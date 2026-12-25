import Sanscript from "@indic-transliteration/sanscript";
// Sarvam can leave isolated words in their original script. Only fill
// gaps from our three fixed lessons; never pretend a failed call worked.
const readings = new Map();
for (const line of [
  "भुगतान bhugtan के ke समय samay काटा kaata गया gaya कर kar है hai फॉर्म form और aur प्रमाणपत्र pramanpatra देखें dekhen कम kam से se अकेले akele कटने katne की ki पुष्टि pushti नहीं nahin होती hoti इस is उदाहरण udaharan में mein केवल keval यही yahi टैक्स tax क्रेडिट credit कोई koi अन्य anya समायोजन samayojan",
  "कुल kul रकम rakam शामिल shamil मूल mool कीमत keemat लिए liye को ko दर dar भाग bhaag दें den यहाँ yahan एक ek ही hi शुल्क shulk",
  "हर har सिर्फ sirf उस us हिस्से hisse पर par लगती lagti निवासी nivasi व्यक्ति vyakti सामान्य samanya स्लैब slab वाली wali आय aay लाख lakh तक tak रिबेट rebate घटता ghatta विशेष vishesh रिटर्न return नियम niyam हैं hain",
]) {
  const tokens = line.split(" ");
  for (let i = 0; i < tokens.length; i += 2)
    readings.set(tokens[i].normalize(), tokens[i + 1]);
}
export function finishRoman(text) {
  const cleaned = text
    .replace(/[।॥]/gu, ".")
    .replace(/[०-९]/gu, (c) => String(c.charCodeAt(0) - 0x966));
  const residual = cleaned.match(/[\u0900-\u097f]/gu)?.length ?? 0;
  if (
    !/[a-z]{4}/i.test(cleaned) ||
    residual > 12 ||
    residual > cleaned.length * 0.3
  )
    return null;
  const output = cleaned.replace(
    /[\u0900-\u097f]+/gu,
    (word) =>
      readings.get(word.normalize()) ?? Sanscript.t(word, "devanagari", "iso"),
  );
  return /[\u0900-\u097f]/u.test(output) ? null : output;
}
