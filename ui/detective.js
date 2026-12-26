import { compute } from "../math.js";
import { fmt } from "./lesson.js";

export const stipend = Object.freeze({
  gross: 20000,
  deposited: 18000,
  tds: 1500,
  shuttle: 500,
});

export function caseFile(t) {
  const { gross, deposited, tds, shuttle } = stipend;
  const { result: gap, delta: remainder } = compute({
    kind: "tds",
    a: gross,
    b: deposited,
    c: tds,
    d: 0,
  });
  const total = deposited + tds + shuttle;
  const difference = [gross, deposited].map(fmt).join(" − ") + " = " + fmt(gap);
  const net =
    [gross, tds, shuttle].map(fmt).join(" − ") + " = " + fmt(deposited);
  const paid = t("Bank credit", "बैंक में जमा");
  const offer = t("Stipend offered", "तय स्टाइपेंड");
  const bus = t("Campus shuttle", "कैंपस बस का किराया");
  const records = [
    {
      label: t("Bank", "बैंक"),
      title: t("Deposit record", "जमा का रिकॉर्ड"),
      rows: [
        [offer, gross],
        [paid, deposited],
      ],
      question: t(
        "What can you tell from these two numbers?",
        "इन दो रकमों से क्या पता चलता है?",
      ),
      answers: [
        [
          t(`All ${fmt(gap)} went to tax`, `पूरे ${fmt(gap)} टैक्स में कटे`),
          t(
            "The bank shows what arrived. Which record shows how much tax was withheld?",
            "बैंक सिर्फ़ जमा रकम दिखाता है। टैक्स की कटौती किस रिकॉर्ड में दिखेगी?",
          ),
        ],
        [
          t(
            `${fmt(gap)} needs an explanation`,
            `${fmt(gap)} का हिसाब अभी बाकी है`,
          ),
          null,
        ],
        [
          t("The full stipend arrived", "पूरा स्टाइपेंड मिला"),
          t(
            "Compare the deposit with the amount offered. Are they equal?",
            "जमा रकम और तय रकम की तुलना करें। क्या दोनों बराबर हैं?",
          ),
        ],
      ],
      proof: difference,
      insight: t(
        "You know the size of the gap. Now check the tax record.",
        "अंतर मिल गया। अब टैक्स का रिकॉर्ड जाँचें।",
      ),
    },
    {
      label: t("TDS", "TDS"),
      title: t("Tax record", "टैक्स का रिकॉर्ड"),
      rows: [
        [t("Original gap", "कुल अंतर"), gap],
        [t("Verified TDS", "सत्यापित TDS"), tds],
      ],
      question: t(
        "How much of the gap still needs explaining?",
        "TDS के बाद कितनी रकम का हिसाब बाकी है?",
      ),
      answers: [
        [fmt(remainder), null],
        [
          fmt(tds),
          t(
            "That amount is already explained by TDS. Subtract it from the gap.",
            "इतनी रकम तो TDS में कट चुकी है। इसे कुल अंतर में से घटाएँ।",
          ),
        ],
        [
          fmt(gap),
          t(
            "That was the starting gap. Account for the verified deduction.",
            "यह शुरुआती अंतर है। इसमें से सत्यापित कटौती घटाएँ।",
          ),
        ],
      ],
      proof: fmt(gap) + " − " + fmt(tds) + " = " + fmt(remainder),
      insight: t(
        "The tax record explains only part of the gap. Look for a second deduction.",
        "TDS से सिर्फ़ एक हिस्से का हिसाब मिला। अब दूसरी कटौती खोजें।",
      ),
    },
    {
      label: t("Payslip", "पर्ची"),
      title: t("Itemised payslip", "भुगतान पर्ची"),
      rows: [
        [offer, gross],
        ["TDS", -tds],
        [bus, -shuttle],
        [t("Net pay", "शुद्ध भुगतान"), gross - tds - shuttle],
      ],
      question: t(
        `What explains the remaining ${fmt(remainder)}?`,
        `बाकी ${fmt(remainder)} कहाँ गए?`,
      ),
      answers: [
        [
          t("Extra TDS", "अतिरिक्त TDS"),
          t(
            "The TDS line matches the tax record exactly. Check the other deduction.",
            "TDS की रकम टैक्स रिकॉर्ड से मिलती है। दूसरी कटौती देखें।",
          ),
        ],
        [
          t("A bank fee", "बैंक शुल्क"),
          t(
            "The bank received the full net pay. Find the charge listed on the payslip.",
            "पर्ची की पूरी शुद्ध रकम बैंक में जमा हुई। पर्ची पर दर्ज शुल्क देखें।",
          ),
        ],
        [bus, null],
      ],
      proof: net,
      insight: t(
        "The payslip now matches the bank deposit.",
        "पर्ची का हिसाब बैंक में जमा रकम से मिल गया।",
      ),
    },
  ];
  return { records, total, net };
}

export function checkChoice(record, selected) {
  const answer = record.answers[selected];
  if (!Number.isInteger(selected) || !answer) return null;
  return { correct: answer[1] === null, message: answer[1] ?? record.insight };
}
