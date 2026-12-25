import React, { useState } from "react";
const languages = {
  "hi-IN": "हिन्दी",
  "bn-IN": "বাংলা",
  "ta-IN": "தமிழ்",
  "te-IN": "తెలుగు",
  "mr-IN": "मराठी",
  "gu-IN": "ગુજરાતી",
  "kn-IN": "ಕನ್ನಡ",
  "ml-IN": "മലയാളം",
  "pa-IN": "ਪੰਜਾਬੀ",
  "od-IN": "ଓଡ଼ିଆ",
  roman: "Hindi in Latin script",
};
export function Translate({ kind, request, t, preferred }) {
  const [target, select] = useState(languages[preferred] ? preferred : "hi-IN"),
    [result, set] = useState(""),
    [busy, wait] = useState(false);
  return (
    <div className="translations">
      <select
        disabled={busy}
        aria-label="Reading language"
        value={target}
        onChange={(e) => {
          select(e.target.value);
          set("");
        }}
      >
        {Object.entries(languages).map(([id, name]) => (
          <option key={id} value={id}>
            {name}
          </option>
        ))}
      </select>
      <button
        disabled={busy}
        onClick={async () => {
          wait(true);
          try {
            set((await request("explain", { kind, target })).text);
          } catch {
            set(t("Translation unavailable.", "अनुवाद उपलब्ध नहीं है।"));
          } finally {
            wait(false);
          }
        }}
      >
        {busy ? "…" : t("Translate lesson", "अनुवाद करें")}
      </button>
      {result && <p role="status">{result}</p>}
    </div>
  );
}
