// Accept only a single, unambiguous amount. Learners always review before scoring.
const small = new Map();
function series(words, start, step = 1) {
  words.split(" ").forEach((word, i) => small.set(word, start + i * step));
}
series(
  "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen",
  0,
);
series("twenty thirty forty fifty sixty seventy eighty ninety", 20, 10);
series(
  "शून्य एक दो तीन चार पाँच छह सात आठ नौ दस ग्यारह बारह तेरह चौदह पंद्रह सोलह सत्रह अठारह उन्नीस",
  0,
);
series("बीस तीस चालीस पचास साठ सत्तर अस्सी नब्बे", 20, 10);
small.set("पांच", 5);
small.set("छः", 6);
small.set("पन्द्रह", 15);
const units = new Map([
  ["hundred", 100],
  ["सौ", 100],
  ["thousand", 1000],
  ["हजार", 1000],
  ["lakh", 100000],
  ["लाख", 100000],
]);
export function spokenAmount(raw) {
  const s = raw
    .normalize("NFD")
    .replace(/़/g, "")
    .replace(/[०-९]/g, (d) => String(d.charCodeAt(0) - 2406))
    .trim()
    .toLowerCase()
    .replace(/[।.!?]+$/u, "")
    .replace(/^(?:₹|rs\.?|inr)\s*/, "")
    .replace(/\s*(?:rupees?|रुपये|रुपए|रूपये)$/, "")
    .trim();
  if (/^(?:\d+|\d{1,3}(?:,\d\d)*,\d{3})(?:\.0{1,2})?$/.test(s)) {
    const amount = Number(s.replaceAll(",", ""));
    return amount <= 1200000 ? amount : null;
  }
  let total = 0,
    group = null,
    last = Infinity;
  if (/\d-|-\d/u.test(s)) return null;
  for (const w of s.split(/[\s-]+/)) {
    if (!w) return null;
    if (small.has(w)) {
      const n = small.get(w);
      if (group === null) group = n;
      else if (group >= 20 && group % 10 === 0 && n > 0 && n < 10) group += n;
      else return null;
    } else if (units.has(w) && group > 0 && units.get(w) < last) {
      last = units.get(w);
      total += group * last;
      group = null;
    } else return null;
  }
  const amount = total + (group ?? 0);
  return amount <= 1200000 ? amount : null;
}
