# Taxshila
[Try the free practice lab](https://taxshila-lab.vercel.app) · [Jump to the interactive worksheets](https://taxshila-lab.vercel.app/#lessons) · [Watch the narrated demo](https://taxshila-lab.vercel.app/mystery.mp4)


A bilingual English and Hindi tax practice lab for Indian students and early earners. Primary Sarvam track **Learn a New Skill**, with **Save More Money** through reconciling tax credits and checking bills. Inspired by the learning approach of [FinEd Saathi](https://dev.to/himanshu_748/i-bought-a-6-share-and-learned-the-hard-way-building-fined-saathi-in-10-days-1980).

## Run
Use Node 24 and npm. Run `npm ci`, `npm test`, `npm run build`, then `npm start`. Open http://127.0.0.1:4173. To generate the optional standalone file after building, run `python3 offline.py`.

## Start with the [stipend mystery](https://taxshila-lab.vercel.app/#case)

You expected ₹20,000. The bank shows ₹18,000. Was the entire difference tax? Inspect three fictional records, test a theory and use the feedback to account for every rupee. Switch between Hindi and English at any step. Both Bulbul v3 recordings play without a live API request.

## Choose a learning path

Select a fictional income situation: student, intern, salaried employee, freelancer, creator or multiple income sources. Each path recommends a different starting worksheet, provides its own sample figures, record checklist and knowledge check. All three worksheets stay accessible in each path. Salaried, freelance, creator and mixed paths also include an editable income-composition exercise to distinguish receipts, assumed allowable reductions and net arithmetic without inferring eligibility or loss treatment. The stipend detective case is a separate fictional example; use **Continue to practice** afterwards. The selector is session-only and does not send role or tax records to Sarvam. No actual tax status, registration obligation, deductions, tax rates, return eligibility or refunds are inferred from a job title. The examples remain pinned to FY 2025–26 / AY 2026–27.

## Explore the worksheets

1. Start with the ₹20,000 internship example. Lower verified TDS to ₹500. Observe the ₹1,500 unexplained gap. Change assumed annual tax to ₹800 and compare the ₹300 balance with the payment gap. The exercise assumes a documented withholding, independent annual tax before credits and no other adjustments. It does not determine whether an internship is taxable, prescribe a rate or promise a refund.
2. Select GST. Split a fictional ₹1,180 inclusive invoice at its stated 18% rate. The taxable base is ₹1,000. Try another rate.
3. Compare ₹8 lakh and ₹9 lakh of taxable income. Watch each slab, then the rebate. Only resident individuals with ordinary slab income up to ₹12 lakh in FY 2025–26, AY 2026–27 under the new regime are modelled. No special-rate income, filing determination or personal advice. Figures are illustrative and exclude statutory rounding.
4. Switch languages and try the numeric challenge below each worksheet. Check your answer for a calculation hint, then shuffle for another problem. The three lessons include 30 practice problems.

The 39-second edited walkthrough uses Sarvam Bulbul narration and replays a recorded Sarvam 105B extraction for the GST example. The app makes live requests when quota is available. When live mode is on, choose **Say answer** for an eight-second recording. Saaras transcribes it, then you can edit the amount before checking. Typed answers always work.

## Optional Sarvam mode
Put SARVAM_API_KEY in a private local .env file and restart the server. Use only fictional questions. Live requests can consume credits. Saaras v4 transcribes a recording of up to 20 seconds. Review it before sending. Sarvam 105B extracts the exercise type and numbers. A restricted OpenUI program renders one of three worksheets. math.js calculates results locally. Bulbul v3 reads a summary on request. The app sends recorded speech, submitted prompts and spoken summary text to Sarvam, and keeps no database. Check extracted values before use. No real accounts, PAN or uploads of documents are needed. Local tests simulate the provider. The optional GitHub workflow checks the real services separately. Microphone use requires HTTPS or localhost.

## References
- [Income Tax Department, ITR-2 FAQ, questions 3–7](https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/itr-2/itr-2-faqs)
- [Income Tax Department, Salaried individuals AY 2026–27](https://www.incometax.gov.in/iec/foportal/help/individual/return-applicable-1?Id=292)
- [Income Tax Department, Business / profession AY 2026–27](https://www.incometax.gov.in/iec/foportal/help/individual-business-profession)
- [Income Tax Department, Income Tax Returns FAQs](https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/income-tax-returns)
- [CBIC, CGST Rule 35](https://cbic-gst.gov.in/pdf/amended-01012022-CGST-Rules-2017-Part-A.pdf#page=34)

## Language tools and safeguards

- Detect language optionally calls Sarvam text-lid to preselect a reading language. The learner can override it.
- The lesson reader sends fixed educational text to Sarvam Translate for ten Indian languages. Romanized Hindi uses the transliteration endpoint. Translated text is machine generated. Check against the original before relying on it.
- The core UI is available in English and Hindi. Additional languages cover the optional explanation only. The standalone offline build skips the API.
- By default a local process allows 120 provider requests per restart, four in parallel and 20 API requests per minute per client. Each provider request times out after 20 seconds. These controls are for a local demonstration, not distributed quotas. Only quiz completion flags persist locally. Text validation catches some identifier patterns but cannot reliably remove personal information.

## Code map

| Module | Responsibility |
|---|---|
| ui/Landing.jsx | Campus artwork, navigation and reduced motion support |
| main.jsx and ui/lesson.js | OpenUI component selection, practice and quiz feedback |
| math.js | Shared arithmetic for the worksheets and voice summaries |
| backend/app.js and backend/contracts.js | Request schemas, speech and exercise routes |
| backend/languages.js and backend/provider.js | Language tools and bounded Sarvam client |
| lab.test.js | Offline regression tests and simulated provider responses |

The illustration is an AI-generated interpretation of Takshashila. This independent educational project has no affiliation with similarly named tax firms. The design uses Fraunces and DM Sans under the SIL Open Font License.

## Hosted demo

Deploy the Vite build and api/[action].js together. Connect a private Vercel Blob store and set SARVAM_API_KEY as a sensitive production variable using a free-credit account with billing disabled. Redeploy after changing settings. Without both variables, the demo stays in practice mode.

The production function reserves one of 24 slots before every Sarvam request. Each slot is a create-only marker in the same store across instances and redeploys. Keep the markers intact. Failed attempts count and storage errors block calls. The markers contain no learner data. This limits request count, not monetary cost. Local runs and the manual GitHub workflow are outside this allowance. A separate per-instance limiter allows six API requests per client per minute and two concurrent provider calls. Practice and quizzes work without credits.
