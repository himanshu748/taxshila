// Illustrative learning routes, not a tax-status classifier. A role changes the
// order, sample figures and questions, never the tax law or the calculator.
export const sources = {
  salary:
    "https://www.incometax.gov.in/iec/foportal/help/individual/return-applicable-1?Id=292",
  business:
    "https://www.incometax.gov.in/iec/foportal/help/individual-business-profession",
  credits:
    "https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/ITR1-FAQ",
  returns:
    "https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/income-tax-returns",
  gst: "https://cbic-gst.gov.in/pdf/amended-01012022-CGST-Rules-2017-Part-A.pdf#page=34",
};
const pair = (en, hi) => [en, hi];
const make = (
  id,
  label,
  summary,
  order,
  samples,
  focus,
  records,
  question,
  options,
  correct,
  explanation,
  refs,
) => ({
  id,
  label,
  summary,
  order,
  samples,
  focus,
  records,
  question,
  options,
  correct,
  explanation,
  refs,
});
export const paths = [
  make(
    "student",
    pair("Student / not earning yet", "छात्र / अभी कमाई नहीं"),
    pair(
      "Start with everyday bills and funding.",
      "रोज़मर्रा के बिल और पढ़ाई के पैसे से शुरू करें।",
    ),
    [1, 0, 2],
    [
      [12000, 11000, 0, 0],
      [590, 18, 0, 0],
      [400000, 0, 0, 0],
    ],
    pair(
      "A purchase may include GST even when you have no earnings. Scholarship or family support is not automatically salary; check the purpose and terms before deciding how any payment is treated.",
      "कमाई न होने पर भी खरीदारी में GST हो सकता है। छात्रवृत्ति या परिवार से मदद अपने आप वेतन नहीं बनती; भुगतान का उद्देश्य और शर्तें जाँचें।",
    ),
    [
      pair("Fee receipt and itemised bill", "फीस की रसीद और पूरे बिल"),
      pair("Scholarship award terms, if any", "छात्रवृत्ति की शर्तें, यदि हों"),
      pair("Bank and interest statements", "बैंक और ब्याज के विवरण"),
    ],
    pair(
      "Does paying GST on a purchase mean you have salary income?",
      "क्या खरीदारी में GST देने का मतलब वेतन की आय है?",
    ),
    [
      pair("Yes", "हाँ"),
      pair("No, these are separate concepts", "नहीं, ये अलग बातें हैं"),
    ],
    1,
    pair(
      "GST is a transaction tax; income tax is a separate calculation based on the nature and amount of income.",
      "GST लेन-देन पर कर है; आयकर अलग से आय की प्रकृति और राशि पर आधारित है।",
    ),
    ["gst", "returns"],
  ),
  make(
    "intern",
    pair("Intern / stipend", "इंटर्न / स्टाइपेंड"),
    pair("Reconcile your first payment.", "अपने पहले भुगतान का मिलान करें।"),
    [0, 1, 2],
    [
      [20000, 18000, 1500, 0],
      [1180, 18, 0, 0],
      [800000, 0, 0, 0],
    ],
    pair(
      "A stipend is a payment description, not a fixed tax category or rate. Look at the arrangement and withholding certificate; a missing amount is not automatically TDS.",
      "स्टाइपेंड भुगतान का नाम है, कोई निश्चित कर श्रेणी या दर नहीं। समझौता और कर कटौती प्रमाणपत्र देखें; कम मिली रकम अपने आप TDS नहीं है।",
    ),
    [
      pair("Offer letter or internship agreement", "ऑफर लेटर या इंटर्नशिप समझौता"),
      pair("Itemised payment statement", "कटौती सहित भुगतान विवरण"),
      pair(
        "TDS certificate where issued and Form 26AS/AIS",
        "जारी किया गया TDS प्रमाणपत्र और फॉर्म 26AS/AIS",
      ),
    ],
    pair(
      "Your payment is ₹500 short after verified TDS. What should you do?",
      "सत्यापित TDS के बाद भी ₹500 कम मिले। क्या करें?",
    ),
    [
      pair("Assume it is extra tax", "इसे अतिरिक्त कर मानें"),
      pair("Check the itemised payment record", "पूरा भुगतान विवरण जाँचें"),
    ],
    1,
    pair(
      "Match each deduction to evidence, then compare verified credits with your annual liability.",
      "हर कटौती का प्रमाण जाँचें, फिर सत्यापित क्रेडिट की तुलना सालाना कर से करें।",
    ),
    ["credits", "returns"],
  ),
  make(
    "salary",
    pair("Salaried employee", "वेतनभोगी कर्मचारी"),
    pair("Understand payroll and annual tax.", "वेतन और सालाना कर समझें।"),
    [2, 0, 1],
    [
      [65000, 61000, 2500, 0],
      [2360, 18, 0, 0],
      [950000, 0, 0, 0],
    ],
    pair(
      "A payslip can contain tax, employee contributions or other deductions. The annual worksheet starts from taxable income after applicable adjustments, not gross or take-home salary.",
      "वेतन पर्ची में कर, कर्मचारी अंशदान या दूसरी कटौती हो सकती है। सालाना अभ्यास सकल या हाथ में आए वेतन से नहीं, लागू समायोजन के बाद कर योग्य आय से शुरू होता है।",
    ),
    [
      pair(
        "Payslips and annual Form 16, where issued",
        "वेतन पर्चियाँ और जारी होने पर फॉर्म 16",
      ),
      pair(
        "Form 26AS/AIS and other income records",
        "फॉर्म 26AS/AIS और दूसरी आय के विवरण",
      ),
      pair(
        "Applicable regime and deduction records",
        "लागू कर व्यवस्था और कटौती के प्रमाण",
      ),
    ],
    pair(
      "Which amount belongs in this slab worksheet?",
      "इस स्लैब अभ्यास में कौन सी राशि भरें?",
    ),
    [
      pair("Take-home salary", "हाथ में आया वेतन"),
      pair(
        "Taxable income under the stated assumptions",
        "दी गई शर्तों के अनुसार कर योग्य आय",
      ),
    ],
    1,
    pair(
      "Net pay and taxable income are not interchangeable. This worksheet does not calculate payroll deductions or decide your tax regime.",
      "हाथ में आया वेतन और कर योग्य आय एक नहीं हैं। यह अभ्यास वेतन कटौती नहीं निकालता और कर व्यवस्था नहीं चुनता।",
    ),
    ["salary", "credits"],
  ),
  make(
    "freelance",
    pair("Freelancer / independent professional", "फ्रीलांसर / स्वतंत्र पेशेवर"),
    pair(
      "Follow invoices, receipts and credits.",
      "इनवॉइस, प्राप्त रकम और कर क्रेडिट समझें।",
    ),
    [0, 1, 2],
    [
      [50000, 44000, 5000, 0],
      [5900, 18, 0, 0],
      [700000, 0, 0, 0],
    ],
    pair(
      "Client receipts and taxable business or professional income can differ. Record business expenses and check whether a presumptive scheme actually applies. GST treatment depends on the supply and registration rules, not your job title.",
      "क्लाइंट से मिली रकम और कर योग्य व्यापार या पेशे की आय अलग हो सकती हैं। खर्च दर्ज करें और जाँचें कि अनुमानित कर योजना लागू है या नहीं। GST आपूर्ति और पंजीकरण नियमों पर निर्भर है, काम के नाम पर नहीं।",
    ),
    [
      pair(
        "Contracts, invoices and bank receipts",
        "समझौते, इनवॉइस और बैंक में प्राप्त रकम",
      ),
      pair(
        "Expense receipts and TDS certificates",
        "खर्च की रसीदें और TDS प्रमाणपत्र",
      ),
      pair(
        "Form 26AS/AIS and GST records if applicable",
        "फॉर्म 26AS/AIS और लागू होने पर GST रिकॉर्ड",
      ),
    ],
    pair(
      "Is the amount received from clients always taxable profit?",
      "क्या क्लाइंट से मिली पूरी रकम हमेशा कर योग्य लाभ है?",
    ),
    [
      pair("Yes, receipts equal profit", "हाँ, प्राप्त रकम ही लाभ है"),
      pair(
        "No, applicable rules and expenses matter",
        "नहीं, लागू नियम और खर्च महत्त्वपूर्ण हैं",
      ),
    ],
    1,
    pair(
      "Receipts, profit, TDS credits and GST are different measures. ITR-3 or ITR-4 eligibility depends on facts; don't assume every freelancer qualifies for presumptive taxation.",
      "प्राप्त रकम, लाभ, TDS क्रेडिट और GST अलग हैं। ITR-3 या ITR-4 की पात्रता तथ्यों पर निर्भर है; हर फ्रीलांसर अनुमानित कर योजना के योग्य नहीं होता।",
    ),
    ["business", "returns", "gst"],
  ),
  make(
    "creator",
    pair("Creator / platform earner", "क्रिएटर / प्लेटफ़ॉर्म से कमाई"),
    pair(
      "Separate sponsorships and platform fees.",
      "स्पॉन्सरशिप और प्लेटफ़ॉर्म शुल्क अलग करें।",
    ),
    [0, 1, 2],
    [
      [30000, 25500, 3000, 0],
      [3540, 18, 0, 0],
      [600000, 0, 0, 0],
    ],
    pair(
      "Brand payments, platform payouts and non-cash benefits may need different treatment. A platform fee is not automatically tax. Foreign or non-cash receipts can require extra review and are outside these simplified worksheets.",
      "ब्रैंड भुगतान, प्लेटफ़ॉर्म से प्राप्त राशि और गैर-नकद लाभ का कर व्यवहार अलग हो सकता है। प्लेटफ़ॉर्म शुल्क अपने आप टैक्स नहीं है। विदेशी या गैर-नकद आय की अलग जाँच ज़रूरी हो सकती है; यह सरल अभ्यास उन्हें शामिल नहीं करता।",
    ),
    [
      pair(
        "Brand contracts and platform payout statements",
        "ब्रैंड समझौते और प्लेटफ़ॉर्म का भुगतान विवरण",
      ),
      pair("Fee, refund and expense records", "शुल्क, रिफंड और खर्च के रिकॉर्ड"),
      pair(
        "Tax certificates and foreign receipts for separate review",
        "कर प्रमाणपत्र और विदेशी प्राप्तियाँ अलग जाँच के लिए",
      ),
    ],
    pair(
      "A payout is less than the agreed amount. Is the entire difference tax?",
      "तय रकम से कम भुगतान मिला। क्या पूरा अंतर टैक्स है?",
    ),
    [
      pair("Yes", "हाँ"),
      pair(
        "No, check platform fees and tax evidence",
        "नहीं, प्लेटफ़ॉर्म शुल्क और कर का प्रमाण जाँचें",
      ),
    ],
    1,
    pair(
      "The payment reconciliation exercise separates verified TDS from other deductions; it does not determine taxable business profit.",
      "भुगतान मिलान का अभ्यास सत्यापित TDS को दूसरी कटौती से अलग करता है; यह कर योग्य व्यापार लाभ नहीं तय करता।",
    ),
    ["business", "returns", "gst"],
  ),
  make(
    "mixed",
    pair("Multiple income sources / side gig", "कई तरह की आय / साइड गिग"),
    pair(
      "Keep income sources and credits separate.",
      "आय के स्रोत और कर क्रेडिट अलग रखें।",
    ),
    [2, 0, 1],
    [
      [45000, 41000, 3000, 0],
      [1770, 18, 0, 0],
      [1100000, 0, 0, 0],
    ],
    pair(
      "Salary and independent work may coexist. Keep separate records, then determine total taxable income and credits under the applicable rules. An ITR suitable for salary-only income may not be suitable when business income is present.",
      "वेतन और स्वतंत्र काम साथ हो सकते हैं। अलग रिकॉर्ड रखें, फिर लागू नियमों के अनुसार कुल कर योग्य आय और क्रेडिट निकालें। केवल वेतन के लिए उपयुक्त ITR व्यापार आय होने पर उपयुक्त नहीं भी हो सकता।",
    ),
    [
      pair(
        "Separate salary and client payment records",
        "वेतन और क्लाइंट भुगतान के अलग रिकॉर्ड",
      ),
      pair(
        "Verified TDS credits across sources",
        "सभी स्रोतों के सत्यापित TDS क्रेडिट",
      ),
      pair(
        "Applicable deductions and return eligibility",
        "लागू कटौतियाँ और रिटर्न की पात्रता",
      ),
    ],
    pair(
      "Can you choose a return solely from your primary job title?",
      "क्या सिर्फ मुख्य काम के नाम से रिटर्न चुन सकते हैं?",
    ),
    [
      pair("Yes", "हाँ"),
      pair(
        "No, all income sources and eligibility matter",
        "नहीं, सभी आय स्रोत और पात्रता महत्त्वपूर्ण हैं",
      ),
    ],
    1,
    pair(
      "An income source can affect return eligibility. Use the relevant official guidance; this practice path is not a return recommendation.",
      "आय का स्रोत रिटर्न की पात्रता बदल सकता है। आधिकारिक मार्गदर्शन देखें; यह अभ्यास रिटर्न की सिफारिश नहीं है।",
    ),
    ["salary", "business", "returns"],
  ),
];
export const getPath = (id) => paths.find((path) => path.id === id) ?? null;
export function pathPreset(id, index, defaults) {
  const path = getPath(id);
  const preset = defaults[index];
  if (!preset) return null;
  return path
    ? {
        kind: preset.kind,
        ...Object.fromEntries(
          "abcd".split("").map((k, i) => [k, path.samples[index][i]]),
        ),
      }
    : { ...preset };
}
export function nextPathLesson(id, index) {
  const order = getPath(id)?.order ?? [0, 1, 2];
  return order[(order.indexOf(index) + 1) % order.length];
}

// Illustrative income composition only. Users supply the amounts they have
// already determined are taxable/allowable; this does not classify expenses.
const independent = (receipts, expenses) => ({
  values: [receipts, expenses],
  labels: [
    pair(
      "Receipts excluding GST (fictional)",
      "GST के बिना प्राप्त रकम (काल्पनिक)",
    ),
    pair("Assumed allowable costs", "मान लिए गए स्वीकार्य खर्च"),
  ],
  result: pair(
    "Illustrative net receipts before other adjustments",
    "अन्य समायोजन से पहले उदाहरण का शुद्ध प्राप्त लाभ",
  ),
  note: pair(
    "Only enter costs assumed allowable for this exercise. This is ordinary receipts-minus-costs arithmetic, not presumptive taxation, a filing calculation, or a decision about GST.",
    "इस अभ्यास में केवल स्वीकार्य माने गए खर्च भरें। यह सिर्फ प्राप्त रकम में से खर्च घटाने का हिसाब है, अनुमानित कर, रिटर्न या GST का निर्णय नहीं।",
  ),
});
export const incomeBridges = {
  salary: {
    values: [840000, 75000],
    labels: [
      pair("Annual salary used in example", "उदाहरण का सालाना वेतन"),
      pair("Assumed applicable salary reductions", "मानी गई लागू वेतन कटौतियाँ"),
    ],
    result: pair(
      "Illustrative salary after these reductions",
      "इन कटौतियों के बाद उदाहरण का वेतन",
    ),
    note: pair(
      "The reduction is a fictional amount, not an automatically allowed deduction. Use the applicable year and regime to establish actual eligibility. Other income and adjustments are excluded.",
      "कटौती काल्पनिक है, अपने आप स्वीकार्य नहीं। वास्तविक पात्रता के लिए लागू वर्ष और व्यवस्था जाँचें। अन्य आय और समायोजन शामिल नहीं हैं।",
    ),
  },
  freelance: independent(900000, 180000),
  creator: independent(600000, 120000),
  mixed: {
    values: [720000, 250000, 50000],
    labels: [
      pair("Already determined taxable salary", "पहले से निर्धारित कर योग्य वेतन"),
      pair(
        "Side-work receipts excluding GST",
        "GST के बिना साइड काम की प्राप्त रकम",
      ),
      pair(
        "Assumed allowable side-work costs",
        "साइड काम के माने गए स्वीकार्य खर्च",
      ),
    ],
    result: pair(
      "Illustrative combined amount before other adjustments",
      "अन्य समायोजन से पहले उदाहरण की संयुक्त राशि",
    ),
    note: pair(
      "This combines an assumed taxable salary with hypothetical net side-work receipts. It does not determine loss set-off, total taxable income, filing eligibility or deductions.",
      "इसमें माना गया कर योग्य वेतन और काल्पनिक शुद्ध साइड काम की रकम जुड़ती है। यह नुकसान समायोजन, कुल कर योग्य आय, रिटर्न पात्रता या कटौती नहीं तय करता।",
    ),
  },
};
export function bridgeResult(id, values) {
  const spec = incomeBridges[id];
  if (
    !spec ||
    !Array.isArray(values) ||
    values.length !== spec.values.length ||
    values.some(
      (v) =>
        typeof v !== "number" || !Number.isFinite(v) || v < 0 || v > 10000000,
    )
  )
    return null;
  // Treat excess deductions/costs as an unresolved scenario rather than infer loss treatment.
  if (id === "mixed")
    return values[2] > values[1]
      ? null
      : Math.round((values[0] + values[1] - values[2]) * 100) / 100;
  return values[1] > values[0]
    ? null
    : Math.round((values[0] - values[1]) * 100) / 100;
}
