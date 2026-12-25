import { compute } from "../math.js";
export const fmt = (v) =>
  (v < -0.004 ? "−" : "") +
  "₹" +
  Math.abs(Number(v.toFixed(2))).toLocaleString("en-IN");

export function lesson(x, t) {
  const { a, b, c, d, kind } = x;
  const { result, delta } = compute(x);
  const data = {
    tds: {
      fields: t(
        ["Gross payment", "Bank deposit", "Verified TDS", "Annual tax assumed"],
        ["कुल भुगतान", "बैंक में मिले", "सत्यापित TDS", "माना गया सालाना कर"],
      ),
      title: t("Payment gap", "भुगतान का अंतर"),
      line: fmt(a) + " − " + fmt(b),
      note: t("Gap after TDS", "TDS के बाद अंतर"),
      value: delta,
      why: t(
        "TDS is tax deducted at source. Check Form 26AS and your certificate. A short payment alone proves nothing about tax. This example assumes the only tax credit is the verified TDS and no other adjustments apply.",
        "TDS भुगतान के समय काटा गया कर है। फॉर्म 26AS और प्रमाणपत्र देखें। कम भुगतान से अकेले कर कटने की पुष्टि नहीं होती। इस उदाहरण में केवल यही टैक्स क्रेडिट है और कोई अन्य समायोजन नहीं है।",
      ),
      q: t(
        "Does TDS alone tell you your final tax?",
        "क्या सिर्फ TDS से अंतिम कर पता चलता है?",
      ),
      options: t(["Yes", "No, check annual tax"], ["हाँ", "नहीं, सालाना कर देखें"]),
      correct: 1,
    },
    gst: {
      fields: t(
        ["Total including GST", "GST rate (%)"],
        ["GST सहित कुल", "GST दर (%)"],
      ),
      title: t("GST inside the price", "कीमत में शामिल GST"),
      line: fmt(a) + " × " + b + " ÷ (100 + " + b + ")",
      note: t("Before GST", "GST से पहले"),
      value: delta,
      why: t(
        "The total already includes tax. Divide it by 1 plus the rate as a fraction to find the base. This example uses one stated rate, with no extra charges.",
        "कुल रकम में टैक्स शामिल है। मूल कीमत के लिए कुल को (1 + दर/100) से भाग दें। यहाँ एक ही दर है और कोई अन्य शुल्क नहीं है।",
      ),
      q: t("Which amount is the rate applied to?", "दर किस रकम पर लगती है?"),
      options: t(["Before-tax price", "Invoice total"], ["मूल कीमत", "कुल बिल"]),
      correct: 0,
    },
    slabs: {
      fields: t(
        ["Taxable income · up to ₹12 lakh"],
        ["कर योग्य आय · ₹12 लाख तक"],
      ),
      title: t("Tax before rebate", "रिबेट से पहले कर"),
      line: "AY 2026–27 · " + t("New regime", "नई व्यवस्था"),
      note: t("After section 87A rebate", "धारा 87A की रिबेट के बाद"),
      value: delta,
      why: t(
        "Only the income in each band gets that rate. This exercise assumes a resident individual with only ordinary slab-rate income up to ₹12 lakh. The rebate reduces tax by up to ₹60,000. Special-rate income and filing rules are outside this example.",
        "हर दर सिर्फ उस हिस्से पर लगती है। यहाँ निवासी व्यक्ति की सामान्य स्लैब वाली आय ₹12 लाख तक है। रिबेट से कर ₹60,000 तक घटता है। विशेष दर वाली आय और रिटर्न के नियम शामिल नहीं हैं।",
      ),
      q: t(
        "Which part enters the 10% band here?",
        "यहाँ 10% की दर किस हिस्से पर है?",
      ),
      options: t(
        ["All income", "Only the slice above ₹8 lakh"],
        ["पूरी आय", "सिर्फ ₹8 लाख से ऊपर का हिस्सा"],
      ),
      correct: 1,
    },
  }[kind];
  return data;
}
