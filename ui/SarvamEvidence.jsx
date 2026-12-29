import React, { useRef } from "react";
import { ArrowUpRight, AudioLines, CheckCircle, Play, Sparkles, Mic } from "lucide-react";

export function SarvamEvidence({ t, live }) {
  const audioEn = useRef(null), audioHi = useRef(null);
  const features = [
    { icon: Sparkles, name: "Sarvam 105B", text: t("Extracts figures from a fictional question. The worksheet then performs deterministic arithmetic.", "काल्पनिक सवाल से रकम निकालता है। गणना अभ्यास में तय तरीके से होती है।") },
    { icon: AudioLines, name: "Bulbul v3", text: t("The case narration in English and Hindi is available as recorded Sarvam audio, even in practice mode.", "अंग्रेज़ी और हिन्दी केस का रिकॉर्ड किया गया Sarvam ऑडियो अभ्यास में भी उपलब्ध है।") },
    { icon: Mic, name: "Saaras v4", text: t("Optional live speech-to-text for questions and numeric answers. You review the transcript before use.", "सवालों और जवाबों के लिए वैकल्पिक लाइव आवाज़ से टेक्स्ट। पहले शब्दों की समीक्षा करें।") }
  ];
  return (
    <section className="technology-page wrap" aria-labelledby="model-title">
    <div className="technology-intro view-kicker"><AudioLines aria-hidden="true"/>{t("TECHNOLOGY · TESTABLE EVIDENCE", "तकनीक · जाँचने योग्य प्रमाण")}</div>
    <div className="model-evidence">
      <div className="model-heading">
        <div>
          <div className="model-kicker"><AudioLines aria-hidden="true" />{t("Built with Sarvam · Language-first learning", "Sarvam के साथ · भाषा से सीखें")}</div>
          <h2 id="model-title">{t("AI explains. You verify.", "AI समझाता है। आप जाँचते हैं।")}</h2>
          <p>{t("The live services are optional; the complete learning journey works without an account or API credits.", "लाइव सेवाएँ वैकल्पिक हैं; बिना अकाउंट या API क्रेडिट के पूरा अभ्यास चलता है।")}</p>
        </div>
        <span className="mode-badge"><CheckCircle aria-hidden="true"/>{live ? t("Live services available", "लाइव सेवाएँ उपलब्ध") : t("Practice mode · no live requests", "अभ्यास · कोई लाइव अनुरोध नहीं")}</span>
      </div>
      <div className="model-grid">
        {features.map(({ icon: Icon, name, text }) => <article key={name}><Icon aria-hidden="true"/><h3>{name}</h3><p>{text}</p></article>)}
      </div>
      <div className="real-audio">
        <h3>{t("Listen to the real Sarvam voices", "असली Sarvam आवाज़ सुनें")}</h3>
        <p>{t("Two recorded Bulbul v3 case narrations, available without a live API request. Play either language and compare.", "Bulbul v3 के दो रिकॉर्ड किए केस, बिना लाइव API अनुरोध के। भाषा चुनकर सुनें।")}</p>
        <div className="real-audio-grid">
          <div><strong>English · Bulbul v3</strong><audio ref={audioEn} aria-label="English Sarvam case narration" src="/case-en.mp3" controls preload="metadata" onPlay={()=>audioHi.current?.pause()}/></div>
          <div><strong>हिन्दी · Bulbul v3</strong><audio ref={audioHi} aria-label="Hindi Sarvam case narration" src="/case-hi.mp3" controls preload="metadata" onPlay={()=>audioEn.current?.pause()}/></div>
        </div>
      </div>
      <div className="model-replay">
        <div><strong><Play aria-hidden="true"/>{t("See a real recorded 105B run", "105B का असली रिकॉर्ड किया रन देखें")}</strong><p>{t("This checkpoint capture shows a live GST extraction made during the hackathon. It is a replay, not a current API request.", "इस चेकपॉइंट में हैकाथॉन का लाइव GST अनुरोध दर्ज है। यह रिकॉर्डिंग है, नया API अनुरोध नहीं।")}</p></div>
        <a href="/checkpoint2.mp4" target={location.protocol === "file:" ? undefined : "_blank"} download={location.protocol === "file:" ? "taxshila-checkpoint2.mp4" : undefined} rel="noreferrer">{t("15-second recording", "15 सेकंड की रिकॉर्डिंग")} <ArrowUpRight aria-hidden="true"/></a>
      </div>
    </div>
    </section>
  );
}
