const API_BASE = (window.HOUSE_TAX_API_BASE || window.location.origin).replace(/\/+$/, "");
const LANGUAGE_KEY = "house-tax-language";

const translations = {
  en: {
    skipLink: "Skip to content",
    brandName: "House Tax",
    brandSubtitle: "Digital Assistant",
    brandHomeAria: "House Tax home",
    mainNavigation: "Main navigation",
    threeSteps: "Three steps",
    languageButton: "ಕನ್ನಡ",
    languageAria: "Switch language to Kannada",
    navChecklist: "Property check",
    navCalculator: "Tax estimate",
    navGuide: "How it works",
    navSurvey: "Feedback",
    heroEyebrow: "Municipal self-service · 1BCP308",
    heroTitle: "Your house tax, made simpler.",
    heroDescription: "Check your property, estimate your tax, and get clear next steps — all in one place.",
    stepOne: "Check your property",
    stepOneNote: "Review your current dues",
    stepTwo: "Estimate your tax",
    stepTwoNote: "See rebates or penalties",
    stepThree: "Share feedback",
    stepThreeNote: "Help improve the service",
    checklistEyebrow: "Step 1 · Property services",
    checklistTitle: "Check your property",
    checklistDescription: "Use your property ID to review dues and prepare a payment receipt.",
    readinessTitle: "Readiness checklist",
    readinessStatus: "{done} of 4 steps ready",
    readyPropertyId: "Enter a valid property ID",
    readyPropertyDetails: "Confirm property details",
    readyTaxEstimate: "Review the tax estimate",
    readyPaymentReceipt: "Generate a payment receipt",
    pidGuideTitle: "Where to find your property ID",
    pidReceiptAria: "Sample tax notice showing where to find the property ID.",
    pidNoticeTitle: "Municipal property tax notice",
    pidWardLabel: "Ward",
    pidPeriodLabel: "Tax year",
    pidGuideNote: "Enter the highlighted ID above.",
    propertyLookupTitle: "Find property dues",
    propertyIdLabel: "Property ID",
    checkDuesButton: "Check dues",
    selectedProperty: "Selected property",
    propertyTypeLabel: "Property type",
    areaLabel: "Built-up area (sq ft)",
    annualDue: "Annual tax due",
    paymentTitle: "Prepare payment receipt",
    paymentDescription: "Enter an amount up to the tax due for your selected period.",
    paymentPeriodLabel: "Payment period",
    annualOption: "Annual",
    halfYearOption: "Half-year",
    amountLabel: "Amount (₹)",
    receiptButton: "Generate receipt",
    receiptTitle: "Payment receipt",
    noReceipt: "No payment yet",
    calculatorEyebrow: "Step 2 · Tax estimator",
    calculatorTitle: "Estimate your house tax",
    calculatorDescription: "Enter your base tax and financial-year month to see the rebate or overdue penalty.",
    baseTaxLabel: "Base tax (₹)",
    financialMonthLabel: "Month in financial year",
    monthApril: "April",
    monthMay: "May",
    monthJune: "June",
    monthJuly: "July",
    monthAugust: "August",
    monthSeptember: "September",
    monthOctober: "October",
    monthNovember: "November",
    monthDecember: "December",
    monthJanuary: "January",
    monthFebruary: "February",
    monthMarch: "March",
    financialMonthNote: "April is month 1; March is month 12.",
    residentialOption: "Residential",
    commercialOption: "Commercial",
    estimateButton: "Calculate estimate",
    estimateResult: "Estimate breakdown",
    totalTaxLabel: "Total tax",
    rebateLabel: "Early payment rebate",
    penaltyLabel: "Overdue penalty",
    estimatePolicyNote: "Rebate: 5% in April–May. Penalty: 2% per overdue month after June.",
    guideEyebrow: "A clear path",
    guideTitle: "How it works",
    guideDescription: "Complete the steps at your own pace. Your feedback helps us improve.",
    guideOneTitle: "Find your property ID",
    guideOneDescription: "Locate the ID highlighted on your municipal tax notice. The sample service accepts IDs in HT-0000 format.",
    guideTwoTitle: "Check your dues",
    guideTwoDescription: "Enter the property ID to see the registered sample address, property type, and annual dues.",
    guideThreeTitle: "Estimate the tax",
    guideThreeDescription: "Enter the base tax and financial-year month to see the early-payment rebate or overdue penalty.",
    guideFourTitle: "Prepare a receipt",
    guideFourDescription: "Choose a period and amount to generate a demo receipt. This assistant does not process a real payment.",
    guideFiveTitle: "Share feedback",
    guideFiveDescription: "Complete the short field survey. It asks for ward and service feedback, not personal or payment details.",
    troubleshootingTitle: "Troubleshooting",
    troubleIdQuestion: "Why can’t I find my property?",
    troubleIdAnswer: "Use a valid HT-0000 ID. This demonstration includes sample properties HT-1001, HT-1002, and HT-1003.",
    troubleEstimateQuestion: "Why does my estimate include a rebate or penalty?",
    troubleEstimateAnswer: "The sample policy gives a 5% rebate in April and May, then adds a 2% penalty for each month after June.",
    troublePaymentQuestion: "Does the receipt confirm an actual payment?",
    troublePaymentAnswer: "No. This demo creates a sample receipt only and does not connect to a bank or payment provider.",
    stepThreeEyebrow: "Step 3 · Your voice matters",
    surveyTitle: "Share your feedback",
    surveyDescription: "Help improve the house tax service with a short, anonymous survey.",
    surveyKpiTitle: "Field survey overview",
    surveyCsvButton: "Download CSV",
    surveyCountLabel: "Survey responses",
    surveyMinutesLabel: "Average minutes",
    surveyRatingLabel: "Average rating",
    surveyAdoptionLabel: "Task completion adoption",
    surveyStatsError: "Survey statistics could not be loaded. Please try again.",
    wardLabel: "Ward",
    wardPlaceholder: "For example, Ward 4",
    userTypeLabel: "You are a",
    durationLabel: "Time spent (minutes)",
    ratingLabel: "Overall rating",
    residentOption: "Resident",
    ownerOption: "Property owner",
    tenantOption: "Tenant",
    otherOption: "Other",
    ratingFive: "5 — Excellent",
    ratingFour: "4 — Good",
    ratingThree: "3 — Okay",
    ratingTwo: "2 — Poor",
    ratingOne: "1 — Very poor",
    completedLabel: "I completed the service task",
    surveyButton: "Submit feedback",
    footerName: "Digital House Tax Assistant",
    footerProject: "Municipal services · 1BCP308",
    lookupSuccess: "Property details updated.",
    estimateSuccess: "Estimate generated.",
    receiptSuccess: "Receipt generated.",
    surveySuccess: "Thank you. Your feedback was saved.",
    genericError: "Unable to complete the request. Please try again.",
    localFallback: "Tax service unavailable; estimate calculated locally."
  },
  kn: {
    skipLink: "ವಿಷಯಕ್ಕೆ ತೆರಳಿ",
    brandName: "ಮನೆ ತೆರಿಗೆ",
    brandSubtitle: "ಡಿಜಿಟಲ್ ಸಹಾಯಕ",
    brandHomeAria: "ಮನೆ ತೆರಿಗೆ ಮುಖಪುಟ",
    mainNavigation: "ಮುಖ್ಯ ನ್ಯಾವಿಗೇಶನ್",
    threeSteps: "ಮೂರು ಹಂತಗಳು",
    languageButton: "English",
    languageAria: "ಭಾಷೆಯನ್ನು ಇಂಗ್ಲಿಷ್‌ಗೆ ಬದಲಿಸಿ",
    navChecklist: "ಆಸ್ತಿ ಪರಿಶೀಲನೆ",
    navCalculator: "ತೆರಿಗೆ ಅಂದಾಜು",
    navGuide: "ಹೇಗೆ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ",
    navSurvey: "ಪ್ರತಿಕ್ರಿಯೆ",
    heroEyebrow: "ನಗರಸಭೆ ಸ್ವಯಂ ಸೇವೆ · 1BCP308",
    heroTitle: "ನಿಮ್ಮ ಮನೆ ತೆರಿಗೆ, ಈಗ ಇನ್ನಷ್ಟು ಸರಳ.",
    heroDescription: "ಆಸ್ತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ, ತೆರಿಗೆಯನ್ನು ಅಂದಾಜಿಸಿ ಮತ್ತು ಮುಂದಿನ ಹಂತಗಳನ್ನು ಒಂದೇ ಸ್ಥಳದಲ್ಲಿ ತಿಳಿಯಿರಿ.",
    stepOne: "ಆಸ್ತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ",
    stepOneNote: "ಪ್ರಸ್ತುತ ಬಾಕಿಯನ್ನು ನೋಡಿ",
    stepTwo: "ತೆರಿಗೆಯನ್ನು ಅಂದಾಜಿಸಿ",
    stepTwoNote: "ರಿಯಾಯಿತಿ ಅಥವಾ ದಂಡ ತಿಳಿಯಿರಿ",
    stepThree: "ಪ್ರತಿಕ್ರಿಯೆ ನೀಡಿ",
    stepThreeNote: "ಸೇವೆಯನ್ನು ಸುಧಾರಿಸಲು ಸಹಾಯ ಮಾಡಿ",
    checklistEyebrow: "ಹಂತ 1 · ಆಸ್ತಿ ಸೇವೆಗಳು",
    checklistTitle: "ನಿಮ್ಮ ಆಸ್ತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ",
    checklistDescription: "ಬಾಕಿಯನ್ನು ಪರಿಶೀಲಿಸಲು ಮತ್ತು ಪಾವತಿ ರಸೀದಿ ಸಿದ್ಧಪಡಿಸಲು ಆಸ್ತಿ ಐಡಿ ಬಳಸಿ.",
    readinessTitle: "ಸಿದ್ಧತೆ ಪರಿಶೀಲನೆ",
    readinessStatus: "4 ಹಂತಗಳಲ್ಲಿ {done} ಸಿದ್ಧ",
    readyPropertyId: "ಸರಿಯಾದ ಆಸ್ತಿ ಐಡಿ ನಮೂದಿಸಿ",
    readyPropertyDetails: "ಆಸ್ತಿ ವಿವರಗಳನ್ನು ಖಚಿತಪಡಿಸಿ",
    readyTaxEstimate: "ತೆರಿಗೆ ಅಂದಾಜು ಪರಿಶೀಲಿಸಿ",
    readyPaymentReceipt: "ಪಾವತಿ ರಸೀದಿ ರಚಿಸಿ",
    pidGuideTitle: "ನಿಮ್ಮ ಆಸ್ತಿ ಐಡಿ ಎಲ್ಲಿ ಸಿಗುತ್ತದೆ",
    pidReceiptAria: "ಆಸ್ತಿ ಐಡಿ ಎಲ್ಲಿ ಸಿಗುತ್ತದೆ ಎಂದು ತೋರಿಸುವ ಮಾದರಿ ತೆರಿಗೆ ಸೂಚನೆ.",
    pidNoticeTitle: "ನಗರಸಭೆ ಆಸ್ತಿ ತೆರಿಗೆ ಸೂಚನೆ",
    pidWardLabel: "ವಾರ್ಡ್",
    pidPeriodLabel: "ತೆರಿಗೆ ವರ್ಷ",
    pidGuideNote: "ಮೇಲಿನ ಹೈಲೈಟ್ ಮಾಡಿದ ಐಡಿ ನಮೂದಿಸಿ.",
    propertyLookupTitle: "ಆಸ್ತಿ ತೆರಿಗೆ ಬಾಕಿ ಹುಡುಕಿ",
    propertyIdLabel: "ಆಸ್ತಿ ಐಡಿ",
    checkDuesButton: "ಬಾಕಿ ಪರಿಶೀಲಿಸಿ",
    selectedProperty: "ಆಯ್ಕೆ ಮಾಡಿದ ಆಸ್ತಿ",
    propertyTypeLabel: "ಆಸ್ತಿ ವಿಧ",
    areaLabel: "ನಿರ್ಮಿತ ವಿಸ್ತೀರ್ಣ (ಚ. ಅಡಿ)",
    annualDue: "ವಾರ್ಷಿಕ ತೆರಿಗೆ ಬಾಕಿ",
    paymentTitle: "ಪಾವತಿ ರಸೀದಿ ಸಿದ್ಧಪಡಿಸಿ",
    paymentDescription: "ಆಯ್ಕೆ ಮಾಡಿದ ಅವಧಿಯ ತೆರಿಗೆ ಬಾಕಿಯ ಮಿತಿಯೊಳಗೆ ಮೊತ್ತ ನಮೂದಿಸಿ.",
    paymentPeriodLabel: "ಪಾವತಿ ಅವಧಿ",
    annualOption: "ವಾರ್ಷಿಕ",
    halfYearOption: "ಅರ್ಧವಾರ್ಷಿಕ",
    amountLabel: "ಮೊತ್ತ (₹)",
    receiptButton: "ರಸೀದಿ ರಚಿಸಿ",
    receiptTitle: "ಪಾವತಿ ರಸೀದಿ",
    noReceipt: "ಇನ್ನೂ ಪಾವತಿ ಇಲ್ಲ",
    calculatorEyebrow: "ಹಂತ 2 · ತೆರಿಗೆ ಅಂದಾಜು",
    calculatorTitle: "ಮನೆ ತೆರಿಗೆ ಅಂದಾಜಿಸಿ",
    calculatorDescription: "ರಿಯಾಯಿತಿ ಅಥವಾ ವಿಳಂಬ ದಂಡ ನೋಡಲು ಮೂಲ ತೆರಿಗೆ ಮತ್ತು ಹಣಕಾಸು ವರ್ಷದ ತಿಂಗಳನ್ನು ನಮೂದಿಸಿ.",
    baseTaxLabel: "ಮೂಲ ತೆರಿಗೆ (₹)",
    financialMonthLabel: "ಹಣಕಾಸು ವರ್ಷದ ತಿಂಗಳು",
    monthApril: "ಏಪ್ರಿಲ್",
    monthMay: "ಮೇ",
    monthJune: "ಜೂನ್",
    monthJuly: "ಜುಲೈ",
    monthAugust: "ಆಗಸ್ಟ್",
    monthSeptember: "ಸೆಪ್ಟೆಂಬರ್",
    monthOctober: "ಅಕ್ಟೋಬರ್",
    monthNovember: "ನವೆಂಬರ್",
    monthDecember: "ಡಿಸೆಂಬರ್",
    monthJanuary: "ಜನವರಿ",
    monthFebruary: "ಫೆಬ್ರವರಿ",
    monthMarch: "ಮಾರ್ಚ್",
    financialMonthNote: "ಏಪ್ರಿಲ್ ತಿಂಗಳು 1; ಮಾರ್ಚ್ ತಿಂಗಳು 12.",
    residentialOption: "ವಸತಿ",
    commercialOption: "ವಾಣಿಜ್ಯ",
    estimateButton: "ತೆರಿಗೆ ಅಂದಾಜಿಸಿ",
    estimateResult: "ಅಂದಾಜಿನ ವಿವರ",
    totalTaxLabel: "ಒಟ್ಟು ತೆರಿಗೆ",
    rebateLabel: "ಮುಂಚಿತ ಪಾವತಿ ರಿಯಾಯಿತಿ",
    penaltyLabel: "ವಿಳಂಬ ದಂಡ",
    estimatePolicyNote: "ಏಪ್ರಿಲ್–ಮೇನಲ್ಲಿ 5% ರಿಯಾಯಿತಿ. ಜೂನ್ ನಂತರ ಪ್ರತಿ ಬಾಕಿ ತಿಂಗಳಿಗೆ 2% ದಂಡ.",
    guideEyebrow: "ಸರಳ ಮಾರ್ಗ",
    guideTitle: "ಇದು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ",
    guideDescription: "ನಿಮ್ಮ ಸಮಯದಲ್ಲಿ ಹಂತಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ. ನಿಮ್ಮ ಪ್ರತಿಕ್ರಿಯೆ ಸೇವೆಯನ್ನು ಸುಧಾರಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.",
    guideOneTitle: "ನಿಮ್ಮ ಆಸ್ತಿ ಐಡಿ ಹುಡುಕಿ",
    guideOneDescription: "ನಗರಸಭೆ ತೆರಿಗೆ ಸೂಚನೆಯಲ್ಲಿ ಗುರುತಿಸಿದ ಐಡಿ ನೋಡಿ. ಮಾದರಿ ಸೇವೆಯಲ್ಲಿ HT-0000 ಮಾದರಿಯ ಐಡಿಗಳನ್ನು ಬಳಸಬಹುದು.",
    guideTwoTitle: "ಬಾಕಿ ಪರಿಶೀಲಿಸಿ",
    guideTwoDescription: "ನೋಂದಾಯಿತ ಮಾದರಿ ವಿಳಾಸ, ಆಸ್ತಿ ವಿಧ ಮತ್ತು ವಾರ್ಷಿಕ ಬಾಕಿ ನೋಡಲು ಆಸ್ತಿ ಐಡಿ ನಮೂದಿಸಿ.",
    guideThreeTitle: "ತೆರಿಗೆ ಅಂದಾಜಿಸಿ",
    guideThreeDescription: "ಮುಂಚಿತ ಪಾವತಿ ರಿಯಾಯಿತಿ ಅಥವಾ ವಿಳಂಬ ದಂಡ ನೋಡಲು ಮೂಲ ತೆರಿಗೆ ಮತ್ತು ಹಣಕಾಸು ವರ್ಷದ ತಿಂಗಳನ್ನು ನಮೂದಿಸಿ.",
    guideFourTitle: "ರಸೀದಿ ಸಿದ್ಧಪಡಿಸಿ",
    guideFourDescription: "ಡೆಮೋ ರಸೀದಿ ರಚಿಸಲು ಅವಧಿ ಮತ್ತು ಮೊತ್ತ ಆಯ್ಕೆಮಾಡಿ. ಈ ಸಹಾಯಕ ನಿಜವಾದ ಪಾವತಿಯನ್ನು ಪ್ರಕ್ರಿಯೆಗೊಳಿಸುವುದಿಲ್ಲ.",
    guideFiveTitle: "ಪ್ರತಿಕ್ರಿಯೆ ನೀಡಿ",
    guideFiveDescription: "ಸಣ್ಣ ಕ್ಷೇತ್ರ ಸಮೀಕ್ಷೆ ಪೂರ್ಣಗೊಳಿಸಿ. ಇದು ವಾರ್ಡ್ ಮತ್ತು ಸೇವೆಯ ಬಗ್ಗೆ ಮಾತ್ರ ಕೇಳುತ್ತದೆ; ವೈಯಕ್ತಿಕ ಅಥವಾ ಪಾವತಿ ವಿವರಗಳನ್ನು ಕೇಳುವುದಿಲ್ಲ.",
    troubleshootingTitle: "ಸಮಸ್ಯೆ ಪರಿಹಾರ",
    troubleIdQuestion: "ನನ್ನ ಆಸ್ತಿ ಏಕೆ ಕಾಣುತ್ತಿಲ್ಲ?",
    troubleIdAnswer: "ಸರಿಯಾದ HT-0000 ಐಡಿ ಬಳಸಿ. ಈ ಡೆಮೋದಲ್ಲಿ HT-1001, HT-1002 ಮತ್ತು HT-1003 ಮಾದರಿ ಆಸ್ತಿಗಳಿವೆ.",
    troubleEstimateQuestion: "ಅಂದಾಜಿನಲ್ಲಿ ರಿಯಾಯಿತಿ ಅಥವಾ ದಂಡ ಏಕೆ ಇದೆ?",
    troubleEstimateAnswer: "ಮಾದರಿ ನೀತಿಯಂತೆ ಏಪ್ರಿಲ್ ಮತ್ತು ಮೇನಲ್ಲಿ 5% ರಿಯಾಯಿತಿ; ಜೂನ್ ನಂತರ ಪ್ರತಿ ತಿಂಗಳಿಗೆ 2% ದಂಡ ಅನ್ವಯಿಸುತ್ತದೆ.",
    troublePaymentQuestion: "ರಸೀದಿ ನಿಜವಾದ ಪಾವತಿಯನ್ನು ದೃಢೀಕರಿಸುತ್ತದೆಯೇ?",
    troublePaymentAnswer: "ಇಲ್ಲ. ಈ ಡೆಮೋ ಮಾದರಿ ರಸೀದಿಯನ್ನು ಮಾತ್ರ ರಚಿಸುತ್ತದೆ; ಬ್ಯಾಂಕ್ ಅಥವಾ ಪಾವತಿ ಪೂರೈಕೆದಾರರೊಂದಿಗೆ ಸಂಪರ್ಕ ಹೊಂದಿಲ್ಲ.",
    stepThreeEyebrow: "ಹಂತ 3 · ನಿಮ್ಮ ಅಭಿಪ್ರಾಯ ಮುಖ್ಯ",
    surveyTitle: "ನಿಮ್ಮ ಪ್ರತಿಕ್ರಿಯೆ ನೀಡಿ",
    surveyDescription: "ಸಣ್ಣ, ಅನಾಮಧೇಯ ಸಮೀಕ್ಷೆಯ ಮೂಲಕ ಮನೆ ತೆರಿಗೆ ಸೇವೆಯನ್ನು ಸುಧಾರಿಸಲು ಸಹಾಯ ಮಾಡಿ.",
    surveyKpiTitle: "ಕ್ಷೇತ್ರ ಸಮೀಕ್ಷೆಯ ಮಾಹಿತಿ",
    surveyCsvButton: "CSV ಡೌನ್‌ಲೋಡ್",
    surveyCountLabel: "ಸಮೀಕ್ಷೆ ಪ್ರತಿಕ್ರಿಯೆಗಳು",
    surveyMinutesLabel: "ಸರಾಸರಿ ನಿಮಿಷಗಳು",
    surveyRatingLabel: "ಸರಾಸರಿ ರೇಟಿಂಗ್",
    surveyAdoptionLabel: "ಕಾರ್ಯಪೂರ್ಣಗೊಳಿಸಿದ ಪ್ರಮಾಣ",
    surveyStatsError: "ಸಮೀಕ್ಷೆ ಅಂಕಿಅಂಶಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    wardLabel: "ವಾರ್ಡ್",
    wardPlaceholder: "ಉದಾಹರಣೆಗೆ, ವಾರ್ಡ್ 4",
    userTypeLabel: "ನೀವು",
    durationLabel: "ಬಳಸಿದ ಸಮಯ (ನಿಮಿಷ)",
    ratingLabel: "ಒಟ್ಟಾರೆ ರೇಟಿಂಗ್",
    residentOption: "ನಿವಾಸಿ",
    ownerOption: "ಆಸ್ತಿ ಮಾಲೀಕ",
    tenantOption: "ಬಾಡಿಗೆದಾರ",
    otherOption: "ಇತರೆ",
    ratingFive: "5 — ಅತ್ಯುತ್ತಮ",
    ratingFour: "4 — ಉತ್ತಮ",
    ratingThree: "3 — ಸರಿ",
    ratingTwo: "2 — ಕಳಪೆ",
    ratingOne: "1 — ತುಂಬಾ ಕಳಪೆ",
    completedLabel: "ನಾನು ಸೇವಾ ಕಾರ್ಯವನ್ನು ಪೂರ್ಣಗೊಳಿಸಿದ್ದೇನೆ",
    surveyButton: "ಪ್ರತಿಕ್ರಿಯೆ ಸಲ್ಲಿಸಿ",
    footerName: "ಡಿಜಿಟಲ್ ಮನೆ ತೆರಿಗೆ ಸಹಾಯಕ",
    footerProject: "ನಗರಸಭೆ ಸೇವೆಗಳು · 1BCP308",
    lookupSuccess: "ಆಸ್ತಿ ವಿವರಗಳನ್ನು ನವೀಕರಿಸಲಾಗಿದೆ.",
    estimateSuccess: "ತೆರಿಗೆ ಅಂದಾಜು ಸಿದ್ಧವಾಗಿದೆ.",
    receiptSuccess: "ರಸೀದಿ ಸಿದ್ಧವಾಗಿದೆ.",
    surveySuccess: "ಧನ್ಯವಾದಗಳು. ನಿಮ್ಮ ಪ್ರತಿಕ್ರಿಯೆ ಉಳಿಸಲಾಗಿದೆ.",
    genericError: "ವಿನಂತಿಯನ್ನು ಪೂರ್ಣಗೊಳಿಸಲಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    localFallback: "ತೆರಿಗೆ ಸೇವೆ ಲಭ್ಯವಿಲ್ಲ; ಅಂದಾಜನ್ನು ಸ್ಥಳೀಯವಾಗಿ ಲೆಕ್ಕಿಸಲಾಗಿದೆ."
  }
};

let selectedProperty = {
  propertyId: "HT-1001",
  address: "12 Lake Road",
  areaSqFt: 1200,
  propertyType: "Residential",
  annualTax: 8400,
  halfYearTax: 4200
};
let currentEstimate = null;
let currentReceipt = null;
const readiness = {
  propertyId: true,
  propertyDetails: false,
  taxEstimate: false,
  paymentReceipt: false
};
const readinessItems = [
  ["propertyId", "ready-property-id"],
  ["propertyDetails", "ready-property-details"],
  ["taxEstimate", "ready-tax-estimate"],
  ["paymentReceipt", "ready-payment-receipt"]
];

function currentLanguage() {
  try {
    return localStorage.getItem(LANGUAGE_KEY) === "kn" ? "kn" : "en";
  } catch {
    return "en";
  }
}

function applyLanguage(language) {
  const dictionary = translations[language];
  document.documentElement.lang = language;
  document.title = language === "kn"
    ? "ಡಿಜಿಟಲ್ ಮನೆ ತೆರಿಗೆ ಸಹಾಯಕ | 1BCP308"
    : "Digital House Tax Assistant | 1BCP308";
  document.querySelectorAll("[data-lang]").forEach((element) => {
    element.textContent = dictionary[element.dataset.lang];
  });
  document.querySelectorAll("[data-lang-aria-label]").forEach((element) => {
    element.setAttribute("aria-label", dictionary[element.dataset.langAriaLabel]);
  });
  document.querySelectorAll("[data-lang-placeholder]").forEach((element) => {
    element.setAttribute("placeholder", dictionary[element.dataset.langPlaceholder]);
  });
  document.getElementById("language-toggle").setAttribute("aria-label", dictionary.languageAria);
  renderProperty(selectedProperty);
  if (currentEstimate) renderEstimate(currentEstimate);
  if (currentReceipt) renderReceipt(currentReceipt);
  renderReadiness();
}

function renderProperty(property) {
  const dictionary = translations[currentLanguage()];
  const locale = currentLanguage() === "kn" ? "kn-IN" : "en-IN";
  const typeKey = property.propertyType === "Commercial" ? "commercialOption" : "residentialOption";
  document.getElementById("property-address").textContent = property.address;
  document.getElementById("property-id-value").textContent = property.propertyId;
  document.getElementById("property-type").textContent = dictionary[typeKey];
  document.getElementById("property-area").textContent = `${property.areaSqFt.toLocaleString(locale)} ${currentLanguage() === "kn" ? "ಚ. ಅಡಿ" : "sq ft"}`;
  document.getElementById("annual-due").textContent = currency(property.annualTax);
  document.getElementById("half-year-due").textContent = `${currency(property.halfYearTax)} ${currentLanguage() === "kn" ? "ಅರ್ಧವಾರ್ಷಿಕ ಪಾವತಿ" : "due half-yearly"}`;
}

function renderEstimate(result) {
  document.getElementById("estimated-total").textContent = currency(result.totalTax);
  document.getElementById("estimated-base").textContent = currency(result.baseTax);
  document.getElementById("estimated-rebate").textContent = `−${currency(result.rebateAmount)}`;
  document.getElementById("estimated-penalty").textContent = `+${currency(result.penaltyAmount)}`;
}

function renderReceipt(receipt) {
  const dictionary = translations[currentLanguage()];
  const periodKey = receipt.period === "Annual" ? "annualOption" : "halfYearOption";
  document.getElementById("receipt-id").textContent = receipt.receiptId;
  document.getElementById("receipt-property").textContent = receipt.propertyId;
  document.getElementById("receipt-period").textContent = dictionary[periodKey];
  document.getElementById("receipt-amount").textContent = currency(receipt.amount);
}

function renderReadiness() {
  const completed = readinessItems.filter(([key]) => readiness[key]).length;
  const dictionary = translations[currentLanguage()];
  const status = dictionary.readinessStatus.replace("{done}", completed);
  readinessItems.forEach(([key, elementId]) => {
    document.getElementById(elementId).classList.toggle("is-complete", readiness[key]);
  });
  const progress = document.getElementById("readiness-progress");
  progress.value = completed;
  progress.textContent = status;
  progress.setAttribute("aria-valuetext", status);
  document.getElementById("readiness-status").textContent = status;
}

function updateReadiness(changes) {
  Object.assign(readiness, changes);
  renderReadiness();
}

function renderSurveyKpis(surveys) {
  const count = surveys.length;
  document.getElementById("survey-count").textContent = new Intl.NumberFormat("en-IN").format(count);
  if (count === 0) {
    document.getElementById("survey-average-minutes").textContent = "—";
    document.getElementById("survey-average-rating").textContent = "—";
    document.getElementById("survey-adoption").textContent = "0%";
    return;
  }
  const minutes = surveys.reduce((sum, survey) => sum + survey.durationMins, 0) / count;
  const rating = surveys.reduce((sum, survey) => sum + survey.rating, 0) / count;
  const completed = surveys.filter((survey) => survey.completed).length;
  const numberFormat = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 1 });
  document.getElementById("survey-average-minutes").textContent = numberFormat.format(minutes);
  document.getElementById("survey-average-rating").textContent = `${numberFormat.format(rating)} / 5`;
  document.getElementById("survey-adoption").textContent = `${numberFormat.format((completed / count) * 100)}%`;
}

async function loadSurveyKpis() {
  const message = document.getElementById("survey-stats-message");
  try {
    const surveys = await api("/api/surveys");
    if (!Array.isArray(surveys)) throw new Error("Survey response must be a list.");
    renderSurveyKpis(surveys);
    setMessage(message, "");
  } catch {
    setMessage(message, translations[currentLanguage()].surveyStatsError, "error");
  }
}

function currency(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2
  }).format(value);
}

function setMessage(element, text, type = "") {
  element.textContent = text;
  element.className = `message ${type}`.trim();
}

async function api(path, options) {
  let response;
  try {
    response = await fetch(`${API_BASE}${path}`, options);
  } catch {
    const error = new Error("Tax service unavailable.");
    error.name = "NetworkError";
    throw error;
  }
  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error("The server returned an invalid response.");
  }
  if (!response.ok) throw new Error(data.error || "Request failed.");
  return data;
}

function calculateEstimateLocally({ area, propertyType, baseTax, month }) {
  if (!Number.isInteger(area) || area < 1 || area > 100000) {
    throw new Error("Area must be an integer between 1 and 100000 square feet.");
  }
  if (!["Residential", "Commercial"].includes(propertyType)) {
    throw new Error("Property type must be Residential or Commercial.");
  }
  if (!Number.isFinite(baseTax) || baseTax < 0 || baseTax > 100000000) {
    throw new Error("Base tax must be a number between 0 and 100000000 INR.");
  }
  if (!Number.isInteger(month) || month < 1 || month > 12) {
    throw new Error("Month must be an integer from 1 to 12.");
  }
  const roundInr = (amount) => Math.round((amount + Number.EPSILON) * 100) / 100;
  const monthsOverdue = Math.max(0, month - 3);
  const rebateAmount = roundInr(month <= 2 ? baseTax * 0.05 : 0);
  const penaltyAmount = roundInr(baseTax * 0.02 * monthsOverdue);
  return {
    area,
    propertyType,
    month,
    currency: "INR",
    baseTax: roundInr(baseTax),
    rebateAmount,
    penaltyAmount,
    monthsOverdue,
    totalTax: roundInr(baseTax - rebateAmount + penaltyAmount)
  };
}

function formIsValid(form) {
  return form.reportValidity();
}

document.getElementById("language-toggle").addEventListener("click", () => {
  const nextLanguage = currentLanguage() === "en" ? "kn" : "en";
  try {
    localStorage.setItem(LANGUAGE_KEY, nextLanguage);
  } catch {
    // Keep language switching available when browser storage is disabled.
  }
  applyLanguage(nextLanguage);
});

applyLanguage(currentLanguage());

document.getElementById("property-id").addEventListener("input", (event) => {
  const propertyId = event.currentTarget.value.trim().toUpperCase();
  const valid = /^HT-\d{4}$/.test(propertyId);
  const changes = { propertyId: valid };
  if (!valid || propertyId !== selectedProperty.propertyId) {
    changes.propertyDetails = false;
    changes.paymentReceipt = false;
  }
  updateReadiness(changes);
});

document.getElementById("calculator-form").addEventListener("input", () => {
  updateReadiness({ taxEstimate: false });
});

document.getElementById("payment-form").addEventListener("input", () => {
  updateReadiness({ paymentReceipt: false });
});

document.getElementById("lookup-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const message = document.getElementById("lookup-message");
  if (!formIsValid(form)) return;
  try {
    const propertyId = form.elements.propertyId.value.trim().toUpperCase();
    const property = await api(`/api/properties/${encodeURIComponent(propertyId)}`);
    selectedProperty = property;
    renderProperty(property);
    document.getElementById("payment-property").value = property.propertyId;
    document.getElementById("payment-amount").value = property.annualTax;
    updateReadiness({ propertyId: true, propertyDetails: true });
    setMessage(message, translations[currentLanguage()].lookupSuccess, "success");
  } catch (error) {
    updateReadiness({ propertyDetails: false, paymentReceipt: false });
    setMessage(message, error.message || translations[currentLanguage()].genericError, "error");
  }
});

document.getElementById("calculator-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const message = document.getElementById("calculator-message");
  if (!formIsValid(form)) return;
  const request = {
    area: Number(form.elements.area.value),
    propertyType: form.elements.propertyType.value,
    baseTax: Number(form.elements.baseTax.value),
    month: Number(form.elements.month.value)
  };
  try {
    let result;
    let usedLocalFallback = false;
    try {
      result = await api("/api/estimate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request)
      });
    } catch (error) {
      if (error.name !== "NetworkError") throw error;
      result = calculateEstimateLocally(request);
      usedLocalFallback = true;
    }
    currentEstimate = result;
    renderEstimate(result);
    updateReadiness({ taxEstimate: true });
    setMessage(
      message,
      translations[currentLanguage()][usedLocalFallback ? "localFallback" : "estimateSuccess"],
      usedLocalFallback ? "fallback" : "success"
    );
  } catch (error) {
    setMessage(message, error.message || translations[currentLanguage()].genericError, "error");
  }
});

document.getElementById("payment-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const message = document.getElementById("payment-message");
  if (!formIsValid(form)) return;
  const request = {
    propertyId: form.elements.propertyId.value.trim().toUpperCase(),
    period: form.elements.period.value,
    amount: Number(form.elements.amount.value)
  };
  try {
    const receipt = await api("/api/payments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(request)
    });
    currentReceipt = receipt;
    renderReceipt(receipt);
    updateReadiness({ paymentReceipt: true });
    setMessage(message, translations[currentLanguage()].receiptSuccess, "success");
  } catch (error) {
    setMessage(message, error.message || translations[currentLanguage()].genericError, "error");
  }
});

document.getElementById("survey-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const message = document.getElementById("survey-message");
  if (!formIsValid(form)) return;
  const request = {
    ward: form.elements.ward.value.trim(),
    userType: form.elements.userType.value,
    durationMins: Number(form.elements.durationMins.value),
    rating: Number(form.elements.rating.value),
    completed: form.elements.completed.checked
  };
  try {
    await api("/api/surveys", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(request)
    });
    form.reset();
    setMessage(message, translations[currentLanguage()].surveySuccess, "success");
    await loadSurveyKpis();
  } catch (error) {
    setMessage(message, error.message || translations[currentLanguage()].genericError, "error");
  }
});

loadSurveyKpis();
