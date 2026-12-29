import React, { useState } from "react";
import { ArrowRight, AudioLines, Code2, CircleCheck, Mic, Square, Wallet, ReceiptText, ChartNoAxesCombined } from "lucide-react";
import { presets } from "../math.js";
import { getPath, pathPreset } from "./paths.js";
import { componentNames, programForExercise } from "./openui.js";
const icons = [Wallet, ReceiptText, ChartNoAxesCombined];

export function Studio({ t, profile, live, blocked, recording, text, setText, exampleText, mic, parse, openTemplate, status }) {
  const [recipe, setRecipe] = useState(1);
  const values = pathPreset(profile, recipe, presets);
  const program = programForExercise(values);
  const names = [
    t("Payment and TDS", "भुगतान और TDS"),
    t("GST inside a bill", "बिल में GST"),
    t("Annual income bands", "सालाना आय स्लैब"),
  ];
  return (
    <section className="studio-page wrap" aria-labelledby="studio-title">
      <div className="view-kicker"><Code2 aria-hidden="true"/>{t("OPENUI STUDIO · BUILD A LEARNING CASE", "OPENUI स्टूडियो · सीखने का अभ्यास बनाएँ")}</div>
      <h1 id="studio-title">{t("Turn a question into a worksheet.", "सवाल से अभ्यास बनाएँ।")}</h1>
      <p className="view-intro">{t("OpenUI selects a real interactive worksheet from a typed component library. The inputs, calculations, exercises and feedback are rendered by the selected component—not a static mock-up.", "OpenUI तय घटकों के संग्रह से असली इंटरैक्टिव अभ्यास चुनता है। फ़ील्ड, गणना, सवाल और प्रतिक्रिया उसी घटक से आती हैं।")}</p>
      <div className="studio-status"><CircleCheck aria-hidden="true"/><strong>{live ? t("Live Sarvam available", "लाइव Sarvam उपलब्ध") : t("Practice mode · no requests sent", "अभ्यास · कोई अनुरोध नहीं")}</strong><span>{live ? t("Question extraction is optional; templates always work.", "सवाल से रकम निकालना वैकल्पिक है; उदाहरण हमेशा चलते हैं।") : t("Templates are deterministic, not model-generated. All worksheets remain interactive.", "उदाहरण तय हैं, मॉडल से नहीं बने। सारे अभ्यास इंटरैक्टिव हैं।")}</span></div>
      <div className="studio-workbench">
        <article>
          <small className="view-kicker">{t("01 · Choose a fictional recipe", "01 · काल्पनिक उदाहरण चुनें")}</small>
          <div className="studio-recipes">{names.map((name,i)=>{const Icon=icons[i];return <button type="button" key={i} aria-pressed={recipe===i} disabled={blocked} onClick={()=>setRecipe(i)}><Icon aria-hidden="true"/><span>{name}<small>{componentNames[presets[i].kind]}</small></span>{recipe===i&&<CircleCheck aria-hidden="true"/>}</button>})}</div>
          <div className="studio-question"><small>{profile ? t("Selected learning path", "चुना गया सीखने का रास्ता") + " · " + t(...getPath(profile).label) : t("General example", "सामान्य उदाहरण")}</small><p>{exampleText(recipe,profile)}</p></div>
          <button type="button" className="pill" disabled={blocked} onClick={()=>openTemplate(recipe,profile)}>{t("Open interactive worksheet", "इंटरैक्टिव अभ्यास खोलें")} <ArrowRight aria-hidden="true"/></button>
        </article>
        <article className="studio-contract">
          <small className="view-kicker">{t("02 · Inspect the generated OpenUI program", "02 · बना OpenUI प्रोग्राम देखें")}</small>
          <h2>{componentNames[values.kind]}</h2>
          <p>{t("A restricted schema validates all amounts. The exact program below is sent to the real OpenUI Renderer.", "सीमित स्कीमा रकम जाँचती है। नीचे का असली प्रोग्राम OpenUI Renderer को मिलता है।")}</p>
          <pre><code>{program}</code></pre>
          <dl><div><dt>{t("Inputs", "इनपुट")}</dt><dd>{t("Four validated numeric arguments", "चार सत्यापित संख्याएँ")}</dd></div><div><dt>{t("Renderer", "रेंडरर")}</dt><dd>@openuidev/react-lang</dd></div><div><dt>{t("Math", "गणना")}</dt><dd>{t("Deterministic, in your browser", "तय तरीके से, आपके ब्राउज़र में")}</dd></div></dl>
        </article>
      </div>
      {live && <article className="studio-live">
        <div className="view-kicker"><AudioLines aria-hidden="true"/>{t("OPTIONAL LIVE AI · SARVAM 105B", "वैकल्पिक लाइव AI · SARVAM 105B")}</div>
        <h2>{t("Ask a fictional question in your own words.", "काल्पनिक सवाल अपने शब्दों में पूछें।")}</h2>
        <p>{t("Type or speak fictional numbers only. Saaras transcripts and 105B output are reviewed before deterministic arithmetic; never send personal records.", "सिर्फ काल्पनिक रकम लिखें या बोलें। गणना से पहले Saaras और 105B आउटपुट देखें; निजी रिकॉर्ड न भेजें।")}</p>
        <textarea maxLength={600} aria-label={t("Fictional question", "काल्पनिक सवाल")} value={text} disabled={blocked} onChange={e=>setText(e.target.value)}/>
        <div className="studio-controls"><button type="button" disabled={blocked&&!recording} onClick={()=>mic()}>{recording?<Square/>:<Mic/>}{recording?t("Stop","रोकें"):t("Speak","बोलें")}</button><button type="button" disabled={blocked||!text.trim()} className="pill" onClick={parse}>{t("Extract and open worksheet", "रकम निकालें और अभ्यास खोलें")} <ArrowRight/></button></div>
        <p role="status">{status}</p>
      </article>}
    </section>
  );
}
