const path = require("path");
const { randomUUID } = require("crypto");
const { promises: fs } = require("fs");
const { Readable } = require("stream");
const express = require("express");
const cors = require("cors");

const app = express();
const port = Number(process.env.PORT) || 3000;
const allowedOrigins = (process.env.FRONTEND_ORIGINS || process.env.FRONTEND_ORIGIN || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);
const surveysPath = path.join(__dirname, "surveys.json");
let surveyWriteQueue = Promise.resolve();

app.use(cors(allowedOrigins.length
  ? {
      origin(origin, callback) {
        callback(null, !origin || allowedOrigins.includes(origin));
      }
    }
  : {}));
app.use(express.json({ limit: "16kb" }));

const properties = new Map([
  ["HT-1001", { propertyId: "HT-1001", address: "12 Lake Road", areaSqFt: 1200, propertyType: "Residential", annualRentalValue: 84000 }],
  ["HT-1002", { propertyId: "HT-1002", address: "44 Market Street", areaSqFt: 1800, propertyType: "Commercial", annualRentalValue: 180000 }],
  ["HT-1003", { propertyId: "HT-1003", address: "8 Garden Avenue", areaSqFt: 950, propertyType: "Residential", annualRentalValue: 63000 }]
]);
const payments = [];

function cleanText(value, maxLength) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function taxForProperty(property) {
  const rate = property.propertyType === "Commercial" ? 0.15 : 0.10;
  const annualTax = Math.round(property.annualRentalValue * rate);
  return { annualTax, halfYearTax: Math.round(annualTax / 2) };
}

function validatePropertyId(value) {
  return typeof value === "string" && /^HT-\d{4}$/.test(value.trim().toUpperCase());
}

function asyncHandler(handler) {
  return (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);
}

function roundInr(value) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

async function readSurveys() {
  let contents;
  try {
    contents = await fs.readFile(surveysPath, "utf8");
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
  const surveys = JSON.parse(contents);
  if (!Array.isArray(surveys)) throw new Error("Survey storage does not contain a record list.");
  return surveys;
}

async function appendSurvey(survey) {
  const operation = surveyWriteQueue.then(async () => {
    const surveys = await readSurveys();
    surveys.push(survey);
    const temporaryPath = `${surveysPath}.${process.pid}.${randomUUID()}.tmp`;
    try {
      await fs.writeFile(temporaryPath, `${JSON.stringify(surveys, null, 2)}\n`, { encoding: "utf8", flag: "wx" });
      await fs.rename(temporaryPath, surveysPath);
    } catch (error) {
      await fs.rm(temporaryPath, { force: true });
      throw error;
    }
    return survey;
  });
  surveyWriteQueue = operation.catch(() => {});
  return operation;
}

function csvCell(value) {
  let text = String(value);
  if (/^\s*[=+\-@]/.test(text)) text = `'${text}`;
  return `"${text.replace(/"/g, '""')}"`;
}

function validSurvey(body) {
  return body
    && typeof body.ward === "string"
    && body.ward.trim().length > 0
    && body.ward.trim().length <= 80
    && typeof body.userType === "string"
    && body.userType.trim().length > 0
    && body.userType.trim().length <= 40
    && Number.isInteger(body.durationMins)
    && body.durationMins >= 0
    && body.durationMins <= 10080
    && Number.isInteger(body.rating)
    && body.rating >= 1
    && body.rating <= 5
    && typeof body.completed === "boolean";
}

app.get("/api/health", (_req, res) => res.json({ status: "ok" }));

app.get("/api/properties/:propertyId", (req, res) => {
  const propertyId = cleanText(req.params.propertyId, 20).toUpperCase();
  if (!validatePropertyId(propertyId)) {
    return res.status(400).json({ error: "Enter a valid property ID in HT-0000 format." });
  }
  const property = properties.get(propertyId);
  if (!property) return res.status(404).json({ error: "Property not found." });
  const tax = taxForProperty(property);
  res.json({ ...property, ...tax, dues: tax.annualTax });
});

app.post("/api/estimate", (req, res) => {
  const { area, propertyType, baseTax, month } = req.body || {};
  if (!Number.isInteger(area) || area < 1 || area > 100000) {
    return res.status(400).json({ error: "Area must be an integer between 1 and 100000 square feet." });
  }
  if (!["Residential", "Commercial"].includes(propertyType)) {
    return res.status(400).json({ error: "Property type must be Residential or Commercial." });
  }
  if (typeof baseTax !== "number" || !Number.isFinite(baseTax) || baseTax < 0 || baseTax > 100000000) {
    return res.status(400).json({ error: "Base tax must be a number between 0 and 100000000 INR." });
  }
  if (!Number.isInteger(month) || month < 1 || month > 12) {
    return res.status(400).json({ error: "Month must be an integer from 1 to 12 (April=1 through March=12)." });
  }

  const rebateRate = 0.05;
  const penaltyRate = 0.02;
  const monthsOverdue = Math.max(0, month - 3);
  const rebateAmount = roundInr(month <= 2 ? baseTax * rebateRate : 0);
  const penaltyAmount = roundInr(baseTax * penaltyRate * monthsOverdue);
  res.json({
    area,
    propertyType,
    month,
    currency: "INR",
    baseTax: roundInr(baseTax),
    rebateRate,
    rebateAmount,
    penaltyRate,
    monthsOverdue,
    penaltyAmount,
    totalTax: roundInr(baseTax - rebateAmount + penaltyAmount)
  });
});

app.get("/api/surveys", asyncHandler(async (_req, res) => {
  res.json(await readSurveys());
}));

app.post("/api/surveys", asyncHandler(async (req, res) => {
  if (!validSurvey(req.body)) {
    return res.status(400).json({
      error: "Survey requires ward, userType, durationMins (0-10080), rating (1-5), and completed (boolean)."
    });
  }
  const survey = {
    ward: req.body.ward.trim(),
    userType: req.body.userType.trim(),
    durationMins: req.body.durationMins,
    rating: req.body.rating,
    completed: req.body.completed,
    timestamp: new Date().toISOString()
  };
  await appendSurvey(survey);
  res.status(201).json(survey);
}));

app.get("/api/surveys.csv", asyncHandler(async (_req, res) => {
  const surveys = await readSurveys();
  const columns = ["ward", "userType", "durationMins", "rating", "completed", "timestamp"];
  res.set({
    "Content-Type": "text/csv; charset=utf-8",
    "Content-Disposition": 'attachment; filename="surveys.csv"'
  });
  const lines = function* () {
    yield `${columns.join(",")}\r\n`;
    for (const survey of surveys) {
      yield `${columns.map((column) => csvCell(survey[column])).join(",")}\r\n`;
    }
  };
  Readable.from(lines()).pipe(res);
}));

app.post("/api/calculate", (req, res) => {
  const areaSqFt = Number(req.body?.areaSqFt);
  const annualRentalValue = Number(req.body?.annualRentalValue);
  const propertyType = cleanText(req.body?.propertyType, 20);
  if (!Number.isInteger(areaSqFt) || areaSqFt < 1 || areaSqFt > 100000) {
    return res.status(400).json({ error: "Area must be between 1 and 100000 square feet." });
  }
  if (!Number.isFinite(annualRentalValue) || annualRentalValue < 0 || annualRentalValue > 100000000) {
    return res.status(400).json({ error: "Annual rental value must be between 0 and 100000000." });
  }
  if (!["Residential", "Commercial"].includes(propertyType)) {
    return res.status(400).json({ error: "Property type must be Residential or Commercial." });
  }
  res.json(taxForProperty({ annualRentalValue, propertyType }));
});

app.post("/api/payments", (req, res) => {
  const propertyId = cleanText(req.body?.propertyId, 20).toUpperCase();
  const amount = Number(req.body?.amount);
  const period = cleanText(req.body?.period, 20);
  if (!validatePropertyId(propertyId) || !properties.has(propertyId)) {
    return res.status(400).json({ error: "A valid existing property ID is required." });
  }
  if (!Number.isFinite(amount) || amount <= 0 || amount > 10000000) {
    return res.status(400).json({ error: "Payment amount must be between 1 and 10000000." });
  }
  if (!["Annual", "Half-year"].includes(period)) {
    return res.status(400).json({ error: "Period must be Annual or Half-year." });
  }
  const property = properties.get(propertyId);
  const tax = taxForProperty(property);
  if (amount > (period === "Annual" ? tax.annualTax : tax.halfYearTax)) {
    return res.status(400).json({ error: "Payment amount exceeds the amount due for this period." });
  }
  const receipt = {
    receiptId: `RCP-${String(payments.length + 1).padStart(6, "0")}`,
    propertyId,
    amount,
    period,
    paidAt: new Date().toISOString()
  };
  payments.push(receipt);
  res.status(201).json(receipt);
});

app.use("/api", (_req, res) => res.status(404).json({ error: "API endpoint not found." }));

app.use(express.static(path.join(__dirname, "..", "frontend")));
app.get("*", (_req, res) => res.sendFile(path.join(__dirname, "..", "frontend", "index.html")));

app.use((error, _req, res, _next) => {
  if (error.type === "entity.parse.failed") return res.status(400).json({ error: "Invalid JSON request." });
  if (error.type === "entity.too.large") return res.status(413).json({ error: "Request body exceeds the 16kb limit." });
  console.error(error);
  res.status(500).json({ error: "Internal server error." });
});

if (require.main === module) {
  app.listen(port, () => console.log(`Digital House Tax Assistant running on http://localhost:${port}`));
}

module.exports = app;
