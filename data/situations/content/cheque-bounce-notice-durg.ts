import type { Situation } from '../types'
import { metaBySlug } from '../meta'

// DRAFT: compact version. Expand to the full template (6 steps, 5+ stages, 6 FAQs) and set draft:false in meta.ts once reviewed.
const situation: Situation = {
  ...metaBySlug['cheque-bounce-notice-durg'],
  updated: '2026-12-19',
  keywords: ['cheque bounce notice Durg', 'चेक बाउंस नोटिस', 'NI Act 138 Durg', 'cheque bounce case Bhilai', 'cheque bounce reply'],
  content: {
    en: {
      title: 'Cheque bounce legal notice or case in Durg (NI Act Section 138)',
      metaTitle: 'Cheque Bounce Notice in Durg/Bhilai? NI Act 138 — What to Do',
      metaDescription: 'Received a cheque bounce notice under Section 138 NI Act in Durg or Bhilai? You have 15 days to pay or reply. Steps, documents and how the case runs in JMFC court Durg.',
      answer:
        'If you have received a cheque bounce notice under Section 138 of the Negotiable Instruments Act, you have 15 days from receiving it to pay the cheque amount — payment within that time means no criminal case can be filed. If you dispute the debt, send a reply through an advocate within the same 15 days and keep proof of it.',
      steps: [
        { title: 'Note the date you received the notice', body: 'Keep the envelope, postal tracking or WhatsApp/email screenshot. The 15-day period runs from the date of receipt.' },
        { title: 'Check the details', body: 'Cheque number, date, amount, bank, the return memo reason ("funds insufficient", "payment stopped", "account closed") and who sent the notice.' },
        { title: 'If you owe the money, pay correctly', body: 'Pay within 15 days by bank transfer or demand draft and take a written receipt that refers to the cheque. Avoid cash without a receipt.' },
        { title: 'If you dispute it, reply in time', body: 'A reply through an advocate setting out your defence — no legally enforceable debt, amount already paid, misuse of a security cheque — protects your position later.' },
        { title: 'If summons arrive, appear', body: 'The offence is bailable. Appearing on the first date and furnishing a bail bond avoids a warrant.' },
      ],
      law: [
        { subject: 'Dishonour of cheque (offence)', newLaw: 'NI Act Section 138', oldLaw: 'Unchanged — not replaced by BNS' },
        { subject: 'Presumption that cheque was for a debt (rebuttable)', newLaw: 'NI Act Section 139', oldLaw: 'Unchanged' },
        { subject: 'Time limit and which court can hear it', newLaw: 'NI Act Section 142', oldLaw: 'Unchanged' },
        { subject: 'Interim compensation up to 20%', newLaw: 'NI Act Section 143A', oldLaw: 'Unchanged' },
        { subject: 'Settlement (compounding) at any stage', newLaw: 'NI Act Section 147', oldLaw: 'Unchanged' },
        { subject: 'Deposit of at least 20% in appeal', newLaw: 'NI Act Section 148', oldLaw: 'Unchanged' },
      ],
      documents: [
        'The legal notice and envelope / proof of the date you received it',
        'Copy of the cheque and bank return memo, if available',
        'Loan or transaction papers, agreements and receipts of earlier payments',
        'Chats, messages or emails about the transaction',
        'Aadhaar and address proof',
      ],
      processIntro: 'Cheque bounce complaints are tried by the Judicial Magistrate (JMFC) courts. A case comes to Durg when the payee\'s bank branch, where the cheque was presented, is in Durg.',
      stages: [
        { label: 'Notice and 15-day period', time: 'Day 0–15', detail: 'Pay or reply.' },
        { label: 'Complaint filed in JMFC court, Durg', time: 'Within 1 month after the 15 days', detail: 'The payee files the complaint with the cheque, memo and notice.' },
        { label: 'Summons and first appearance', time: 'Weeks to months', detail: 'Appear, furnish bail bond, and the court asks whether you admit the offence.' },
        { label: 'Evidence, arguments and judgment', time: 'Months', detail: 'Summary trial. The matter can be settled at any stage.' },
      ],
      faqs: [
        { q: 'What is the punishment for cheque bounce?', a: 'Up to 2 years\' imprisonment, or a fine up to twice the cheque amount, or both. In practice many cases are settled because the offence can be compounded at any stage.' },
        { q: 'Is a security cheque also covered?', a: 'It can be. Courts have held that a security cheque can lead to a Section 138 case if the debt had become payable when it was presented. Whether that applies depends on your facts.' },
        { q: 'I did not receive the notice. Can a case still be filed?', a: 'If the notice was correctly sent to your address and returned as "refused" or "not claimed", the law may treat it as served. Keep your address updated and do not refuse registered post.' },
      ],
    },
    hi: {
      title: 'दुर्ग में चेक बाउंस लीगल नोटिस या केस (NI एक्ट धारा 138)',
      metaTitle: 'दुर्ग-भिलाई में चेक बाउंस नोटिस मिला? NI एक्ट 138 — क्या करें',
      metaDescription: 'दुर्ग या भिलाई में NI एक्ट धारा 138 के तहत चेक बाउंस नोटिस मिला है? भुगतान या जवाब के लिए 15 दिन होते हैं। कदम, दस्तावेज़ और JMFC कोर्ट दुर्ग में केस कैसे चलता है।',
      answer:
        'अगर आपको नेगोशिएबल इंस्ट्रूमेंट्स एक्ट की धारा 138 के तहत चेक बाउंस नोटिस मिला है, तो नोटिस मिलने से 15 दिन में चेक की राशि चुकाने पर आपराधिक केस दर्ज नहीं हो सकता। अगर आप कर्ज़ से इनकार करते हैं, तो इन्हीं 15 दिनों में वकील के माध्यम से जवाब भेजें और उसका प्रमाण रखें।',
      steps: [
        { title: 'नोटिस मिलने की तारीख नोट करें', body: 'लिफाफा, डाक ट्रैकिंग या WhatsApp/ईमेल का स्क्रीनशॉट रखें। 15 दिन की अवधि नोटिस मिलने की तारीख से गिनी जाती है।' },
        { title: 'विवरण जांचें', body: 'चेक नंबर, तारीख, राशि, बैंक, लौटने का कारण ("अपर्याप्त राशि", "भुगतान रोका गया", "खाता बंद") और नोटिस किसने भेजा।' },
        { title: 'पैसा देना है तो सही तरीके से दें', body: '15 दिन में बैंक ट्रांसफर या डिमांड ड्राफ्ट से भुगतान करें और चेक का हवाला देती लिखित रसीद लें। बिना रसीद नकद देने से बचें।' },
        { title: 'विवाद है तो समय पर जवाब दें', body: 'वकील के माध्यम से अपना बचाव लिखकर भेजें — कोई कानूनी रूप से वसूली योग्य कर्ज़ नहीं, राशि पहले ही चुकाई जा चुकी, सिक्योरिटी चेक का दुरुपयोग — इससे आगे आपकी स्थिति मज़बूत रहती है।' },
        { title: 'समन आए तो हाज़िर हों', body: 'यह अपराध जमानती है। पहली तारीख पर हाज़िर होकर बेल बॉन्ड भरने से वारंट से बचा जा सकता है।' },
      ],
      law: [
        { subject: 'चेक अनादरण (अपराध)', newLaw: 'NI एक्ट धारा 138', oldLaw: 'अपरिवर्तित — BNS से नहीं बदला' },
        { subject: 'चेक कर्ज़ के लिए दिया गया था, यह अनुमान (खंडन योग्य)', newLaw: 'NI एक्ट धारा 139', oldLaw: 'अपरिवर्तित' },
        { subject: 'समय सीमा और कौन सी कोर्ट सुनेगी', newLaw: 'NI एक्ट धारा 142', oldLaw: 'अपरिवर्तित' },
        { subject: '20% तक अंतरिम मुआवज़ा', newLaw: 'NI एक्ट धारा 143A', oldLaw: 'अपरिवर्तित' },
        { subject: 'किसी भी चरण में समझौता (राजीनामा)', newLaw: 'NI एक्ट धारा 147', oldLaw: 'अपरिवर्तित' },
        { subject: 'अपील में कम से कम 20% जमा', newLaw: 'NI एक्ट धारा 148', oldLaw: 'अपरिवर्तित' },
      ],
      documents: [
        'लीगल नोटिस और लिफाफा / नोटिस मिलने की तारीख का प्रमाण',
        'उपलब्ध हो तो चेक और बैंक रिटर्न मेमो की कॉपी',
        'उधार या लेनदेन के कागज़, एग्रीमेंट और पहले किए भुगतान की रसीदें',
        'लेनदेन से जुड़ी चैट, मैसेज या ईमेल',
        'आधार और पते का प्रमाण',
      ],
      processIntro: 'चेक बाउंस की शिकायतें न्यायिक मजिस्ट्रेट (JMFC) कोर्ट में चलती हैं। केस दुर्ग में तब आता है जब पैसा पाने वाले की वह बैंक शाखा, जहां चेक लगाया गया, दुर्ग में हो।',
      stages: [
        { label: 'नोटिस और 15 दिन की अवधि', time: 'दिन 0–15', detail: 'भुगतान करें या जवाब दें।' },
        { label: 'JMFC कोर्ट, दुर्ग में शिकायत', time: '15 दिन के बाद 1 महीने के अंदर', detail: 'पैसा पाने वाला चेक, मेमो और नोटिस के साथ शिकायत दाखिल करता है।' },
        { label: 'समन और पहली हाज़िरी', time: 'सप्ताहों से महीनों', detail: 'हाज़िर होकर बेल बॉन्ड भरें; कोर्ट पूछता है कि आप अपराध स्वीकार करते हैं या नहीं।' },
        { label: 'सबूत, बहस और फैसला', time: 'कई महीने', detail: 'संक्षिप्त विचारण। किसी भी चरण में समझौता हो सकता है।' },
      ],
      faqs: [
        { q: 'चेक बाउंस की सज़ा क्या है?', a: '2 साल तक की कैद, या चेक राशि के दोगुने तक जुर्माना, या दोनों। व्यवहार में कई केस समझौते से खत्म होते हैं क्योंकि यह अपराध किसी भी चरण में राजीनामा योग्य है।' },
        { q: 'क्या सिक्योरिटी चेक पर भी केस होता है?', a: 'हो सकता है। अदालतों ने माना है कि अगर चेक लगाते समय कर्ज़ देय हो चुका था तो सिक्योरिटी चेक पर भी धारा 138 का केस बन सकता है। यह आपके तथ्यों पर निर्भर है।' },
        { q: 'मुझे नोटिस मिला ही नहीं, क्या फिर भी केस हो सकता है?', a: 'अगर नोटिस आपके सही पते पर भेजा गया और "इनकार" या "नहीं लिया" लिखकर लौटा, तो कानून इसे तामील माना जा सकता है। अपना पता अपडेट रखें और रजिस्टर्ड डाक लेने से मना न करें।' },
      ],
    },
  },
}

export default situation
