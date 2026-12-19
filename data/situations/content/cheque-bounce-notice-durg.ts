import type { Situation } from '../types'
import { metaBySlug } from '../meta'

const situation: Situation = {
  ...metaBySlug['cheque-bounce-notice-durg'],
  updated: '2026-12-19',
  keywords: [
    'cheque bounce notice Durg', 'चेक बाउंस नोटिस', 'NI Act 138 Durg', 'cheque bounce case Bhilai', 'cheque bounce reply notice',
    'cheque bounce 15 days', 'section 138 JMFC Durg', 'cheque bounce settlement Lok Adalat Durg', 'चेक बाउंस केस भिलाई',
  ],
  content: {
    en: {
      title: 'Cheque bounce notice or case in Durg-Bhilai (NI Act Section 138): what to do',
      metaTitle: 'Cheque Bounce Notice in Durg / Bhilai? NI Act 138 — 15-Day Rule, Reply, Case',
      metaDescription:
        'Received a cheque bounce notice under Section 138 NI Act in Durg or Bhilai? You have 15 days to pay or reply. Steps, documents, defences and how the case runs in the JMFC courts, Durg.',
      answer:
        'If you have received a legal notice for a bounced cheque under Section 138 of the Negotiable Instruments Act, you have 15 days from the day you received it to pay the cheque amount; paying within that time means a criminal complaint cannot be filed. If you do not owe the money, send a reply through an advocate within the same 15 days and keep proof of it, because that reply often becomes your first line of defence.',
      caution: 'Do not ignore the notice or refuse to accept registered post. A refused or unclaimed notice can still be treated as served, and the 15 days keep running.',
      steps: [
        { title: 'Note the exact date you received the notice', body: 'Keep the envelope, postal tracking printout, or the WhatsApp / email screenshot. The 15-day period is counted from the date of receipt, so this date matters more than the date written on the notice.' },
        { title: 'Check every detail in the notice', body: 'Cheque number, date, amount, bank, the reason on the return memo ("funds insufficient", "payment stopped by drawer", "account closed", "signature differs") and who sent the notice. Mistakes in amount or details can be raised in your reply.' },
        { title: 'If you owe the amount, pay it the right way', body: 'Pay within 15 days by bank transfer or demand draft, and take a written receipt that mentions the cheque number. Avoid cash without a receipt. Payment in time ends the criminal side of the matter.' },
        { title: 'If you dispute it, reply within 15 days', body: 'Through an advocate, explain your defence in writing: no legally enforceable debt, the amount was already repaid, the cheque was a blank security cheque that was misused, or the figure is inflated. Send it by registered post or speed post and keep the receipt.' },
        { title: 'Gather your proof now', body: 'Loan papers, agreements, earlier repayment receipts, bank statements and chats are easier to collect today than months later when the case reaches evidence.' },
        { title: 'If court summons arrive, appear on the date', body: 'The offence is bailable. Appearing on the first date with your advocate and furnishing a bail bond avoids a warrant. Settlement is possible at any stage, including in Lok Adalat.' },
      ],
      law: [
        { subject: 'Dishonour of cheque (offence)', newLaw: 'NI Act Section 138', oldLaw: 'Unchanged (not replaced by BNS)' },
        { subject: 'Presumption that the cheque was for a debt (can be rebutted)', newLaw: 'NI Act Section 139', oldLaw: 'Unchanged' },
        { subject: 'Liability of company directors and partners', newLaw: 'NI Act Section 141', oldLaw: 'Unchanged' },
        { subject: 'Time limit for complaint and which court hears it', newLaw: 'NI Act Section 142', oldLaw: 'Unchanged' },
        { subject: 'Interim compensation up to 20% of the cheque amount', newLaw: 'NI Act Section 143A', oldLaw: 'Unchanged' },
        { subject: 'Settlement (compounding) at any stage', newLaw: 'NI Act Section 147', oldLaw: 'Unchanged' },
        { subject: 'Deposit of at least 20% when appealing a conviction', newLaw: 'NI Act Section 148', oldLaw: 'Unchanged' },
      ],
      documents: [
        'The legal notice and its envelope, or proof of the date you received it',
        'Copy of the cheque and the bank return memo, if available',
        'Loan or transaction papers, agreements and promissory notes',
        'Receipts and bank statements showing earlier repayments',
        'Chats, messages or emails about the transaction or the cheque',
        'For a business: GST invoices, ledger account and company / firm documents',
        'Aadhaar and address proof',
      ],
      processIntro:
        'Cheque bounce complaints are tried by the Judicial Magistrate First Class (JMFC) courts. A case is filed in Durg when the payee\'s bank branch, where the cheque was presented for collection, is in Durg district, which covers Bhilai, Risali, Kumhari and Jamul as well.',
      stages: [
        { label: 'Cheque returned and notice sent', time: 'Within 30 days of the return memo', detail: 'The payee must send a written demand notice within 30 days of learning that the cheque bounced.' },
        { label: '15-day period to pay or reply', time: 'Day 0–15 from receipt', detail: 'Payment in this period ends the matter. A reply sets out your defence on record.' },
        { label: 'Complaint in JMFC court, Durg', time: 'Within 1 month after the 15 days', detail: 'The payee files the complaint with the cheque, memo, notice and proof of service. Delay can be condoned only for sufficient cause.' },
        { label: 'Summons and first appearance', time: 'Weeks to a few months', detail: 'You appear, furnish a bail bond and the court records whether you admit the offence. Interim compensation may be sought.' },
        { label: 'Evidence and judgment', time: 'Several months', detail: 'The case runs as a summary trial. Your defence is tested through documents and cross-examination. Settlement can happen at any point.' },
        { label: 'Appeal', time: 'Within 30 days of judgment', detail: 'An appeal lies to the Sessions Court, Durg. On conviction, the court may require a deposit of at least 20% of the fine or compensation.' },
      ],
      localNote:
        'National and permanent Lok Adalats held at the District Court, Durg regularly take up cheque bounce matters. Settling at an early stage is usually cheaper; courts can impose higher costs when a case is compounded late.',
      faqs: [
        { q: 'What is the punishment for cheque bounce?', a: 'Up to 2 years\' imprisonment, or a fine up to twice the cheque amount, or both. In practice many cases end in settlement because the offence can be compounded at any stage.' },
        { q: 'Can a case be filed on a security cheque?', a: 'It can. Courts have held that a security cheque can lead to a Section 138 case if the debt had become payable on the date it was presented. Whether that applies depends on your agreement and facts.' },
        { q: 'I never received the notice. Can a case still be filed?', a: 'If the notice was correctly sent to your address and came back as "refused" or "not claimed", the law may treat it as served. Keep your address updated with lenders and do not refuse registered post.' },
        { q: 'Will I be arrested in a cheque bounce case?', a: 'Not usually. The offence is bailable and the case starts with summons. A warrant is issued mainly when someone ignores summons repeatedly, so appear on the dates given.' },
        { q: 'My cheque bounced to me. What should I do as the payee?', a: 'Send a legal notice within 30 days of the return memo, wait 15 days from its delivery, and file the complaint within the next one month. Keep the original cheque and memo safely; missing a deadline can weaken the case.' },
        { q: 'Can the case be settled after it is filed?', a: 'Yes. A written settlement can be filed at any stage and the court can close the case. Lok Adalats at the District Court, Durg also settle such matters.' },
        { q: 'I live in Bhilai. Where will the case be heard?', a: 'It depends on where the payee\'s bank branch is, not where you live. If that branch is anywhere in Durg district, including Bhilai, Supela, Risali or Kumhari, the case is heard in the JMFC courts at the District Court, Durg.' },
      ],
    },
    hi: {
      title: 'दुर्ग-भिलाई में चेक बाउंस नोटिस या केस (NI एक्ट धारा 138): क्या करें',
      metaTitle: 'दुर्ग / भिलाई में चेक बाउंस नोटिस मिला? NI एक्ट 138 — 15 दिन का नियम, जवाब, केस',
      metaDescription:
        'दुर्ग या भिलाई में NI एक्ट धारा 138 का चेक बाउंस नोटिस मिला है? भुगतान या जवाब के लिए 15 दिन होते हैं। कदम, दस्तावेज़, बचाव और JMFC कोर्ट दुर्ग में केस कैसे चलता है।',
      answer:
        'अगर आपको नेगोशिएबल इंस्ट्रूमेंट्स एक्ट की धारा 138 के तहत चेक बाउंस का लीगल नोटिस मिला है, तो नोटिस मिलने के दिन से 15 दिन में चेक की राशि चुकाने पर आपराधिक शिकायत दर्ज नहीं हो सकती। अगर आप पैसा नहीं देते हैं या कर्ज़ से इनकार करते हैं, तो इन्हीं 15 दिनों में वकील के माध्यम से जवाब भेजें और उसका प्रमाण रखें, क्योंकि यही जवाब आगे आपके बचाव की पहली कड़ी बनता है।',
      caution: 'नोटिस को अनदेखा न करें और रजिस्टर्ड डाक लेने से मना न करें। इनकार या "नहीं लिया" लिखकर लौटा नोटिस भी तामील माना जा सकता है और 15 दिन चलते रहते हैं।',
      steps: [
        { title: 'नोटिस मिलने की सही तारीख नोट करें', body: 'लिफाफा, डाक ट्रैकिंग का प्रिंट, या WhatsApp / ईमेल का स्क्रीनशॉट रखें। 15 दिन नोटिस मिलने की तारीख से गिने जाते हैं, इसलिए यह तारीख नोटिस पर लिखी तारीख से ज़्यादा ज़रूरी है।' },
        { title: 'नोटिस का हर विवरण जांचें', body: 'चेक नंबर, तारीख, राशि, बैंक, रिटर्न मेमो में लौटने का कारण ("अपर्याप्त राशि", "भुगतान रोका गया", "खाता बंद", "हस्ताक्षर मेल नहीं") और नोटिस किसने भेजा। राशि या विवरण में गलती हो तो जवाब में उठाई जा सकती है।' },
        { title: 'पैसा देना है तो सही तरीके से दें', body: '15 दिन के अंदर बैंक ट्रांसफर या डिमांड ड्राफ्ट से भुगतान करें और चेक नंबर लिखी लिखित रसीद लें। बिना रसीद नकद देने से बचें। समय पर भुगतान से मामले का आपराधिक पक्ष खत्म हो जाता है।' },
        { title: 'विवाद है तो 15 दिन में जवाब दें', body: 'वकील के माध्यम से अपना बचाव लिखित में भेजें: कोई कानूनी रूप से वसूली योग्य कर्ज़ नहीं, राशि पहले ही चुकाई जा चुकी, खाली सिक्योरिटी चेक का दुरुपयोग हुआ, या रकम बढ़ा-चढ़ाकर लिखी गई। रजिस्टर्ड या स्पीड पोस्ट से भेजें और रसीद रखें।' },
        { title: 'अपने सबूत अभी इकट्ठा करें', body: 'उधार के कागज़, एग्रीमेंट, पहले किए भुगतान की रसीदें, बैंक स्टेटमेंट और चैट आज इकट्ठा करना आसान है; महीनों बाद जब केस सबूत के चरण में पहुंचेगा, तब मुश्किल होगी।' },
        { title: 'समन आए तो तारीख पर हाज़िर हों', body: 'यह अपराध जमानती है। पहली तारीख पर वकील के साथ हाज़िर होकर बेल बॉन्ड भरने से वारंट से बचा जा सकता है। लोक अदालत सहित किसी भी चरण में समझौता संभव है।' },
      ],
      law: [
        { subject: 'चेक अनादरण (अपराध)', newLaw: 'NI एक्ट धारा 138', oldLaw: 'अपरिवर्तित (BNS से नहीं बदला)' },
        { subject: 'चेक कर्ज़ के लिए दिया गया था, यह अनुमान (खंडन योग्य)', newLaw: 'NI एक्ट धारा 139', oldLaw: 'अपरिवर्तित' },
        { subject: 'कंपनी के डायरेक्टर और फर्म के पार्टनर की ज़िम्मेदारी', newLaw: 'NI एक्ट धारा 141', oldLaw: 'अपरिवर्तित' },
        { subject: 'शिकायत की समय सीमा और कौन सी कोर्ट सुनेगी', newLaw: 'NI एक्ट धारा 142', oldLaw: 'अपरिवर्तित' },
        { subject: 'चेक राशि का 20% तक अंतरिम मुआवज़ा', newLaw: 'NI एक्ट धारा 143A', oldLaw: 'अपरिवर्तित' },
        { subject: 'किसी भी चरण में समझौता (राजीनामा)', newLaw: 'NI एक्ट धारा 147', oldLaw: 'अपरिवर्तित' },
        { subject: 'सज़ा के खिलाफ अपील में कम से कम 20% जमा', newLaw: 'NI एक्ट धारा 148', oldLaw: 'अपरिवर्तित' },
      ],
      documents: [
        'लीगल नोटिस और उसका लिफाफा, या नोटिस मिलने की तारीख का प्रमाण',
        'उपलब्ध हो तो चेक और बैंक रिटर्न मेमो की कॉपी',
        'उधार या लेनदेन के कागज़, एग्रीमेंट और प्रोनोट',
        'पहले किए भुगतान की रसीदें और बैंक स्टेटमेंट',
        'लेनदेन या चेक से जुड़ी चैट, मैसेज या ईमेल',
        'बिज़नेस का मामला हो तो GST बिल, खाता-बही और कंपनी / फर्म के कागज़',
        'आधार और पते का प्रमाण',
      ],
      processIntro:
        'चेक बाउंस की शिकायतें न्यायिक मजिस्ट्रेट प्रथम श्रेणी (JMFC) कोर्ट में चलती हैं। केस दुर्ग में तब दर्ज होता है जब पैसा पाने वाले की वह बैंक शाखा, जहां चेक लगाया गया, दुर्ग जिले में हो — इसमें भिलाई, रिसाली, कुम्हारी और जामुल भी आते हैं।',
      stages: [
        { label: 'चेक लौटा और नोटिस भेजा गया', time: 'रिटर्न मेमो के 30 दिन के अंदर', detail: 'चेक बाउंस की जानकारी मिलने के 30 दिन के अंदर पैसा पाने वाले को लिखित मांग नोटिस भेजना होता है।' },
        { label: 'भुगतान या जवाब के 15 दिन', time: 'नोटिस मिलने से दिन 0–15', detail: 'इस अवधि में भुगतान से मामला खत्म। जवाब से आपका बचाव रिकॉर्ड पर आता है।' },
        { label: 'JMFC कोर्ट, दुर्ग में शिकायत', time: '15 दिन के बाद 1 महीने के अंदर', detail: 'पैसा पाने वाला चेक, मेमो, नोटिस और तामील के प्रमाण के साथ शिकायत दाखिल करता है। देरी केवल पर्याप्त कारण होने पर माफ होती है।' },
        { label: 'समन और पहली हाज़िरी', time: 'कुछ सप्ताह से कुछ महीने', detail: 'आप हाज़िर होकर बेल बॉन्ड भरते हैं और कोर्ट दर्ज करता है कि आप अपराध स्वीकार करते हैं या नहीं। अंतरिम मुआवज़े की मांग हो सकती है।' },
        { label: 'सबूत और फैसला', time: 'कई महीने', detail: 'केस संक्षिप्त विचारण की तरह चलता है। दस्तावेज़ों और जिरह से आपका बचाव परखा जाता है। किसी भी समय समझौता हो सकता है।' },
        { label: 'अपील', time: 'फैसले के 30 दिन के अंदर', detail: 'अपील सत्र न्यायालय, दुर्ग में होती है। सज़ा होने पर कोर्ट जुर्माना या मुआवज़े का कम से कम 20% जमा करने को कह सकता है।' },
      ],
      localNote:
        'जिला न्यायालय, दुर्ग में लगने वाली राष्ट्रीय और स्थायी लोक अदालतों में चेक बाउंस के मामले नियमित रूप से रखे जाते हैं। शुरुआती चरण में समझौता आमतौर पर सस्ता पड़ता है; देर से राजीनामा करने पर कोर्ट ज़्यादा खर्च लगा सकता है।',
      faqs: [
        { q: 'चेक बाउंस की सज़ा क्या है?', a: '2 साल तक की कैद, या चेक राशि के दोगुने तक जुर्माना, या दोनों। व्यवहार में कई केस समझौते से खत्म होते हैं क्योंकि यह अपराध किसी भी चरण में राजीनामा योग्य है।' },
        { q: 'क्या सिक्योरिटी चेक पर भी केस हो सकता है?', a: 'हो सकता है। अदालतों ने माना है कि अगर चेक लगाने की तारीख पर कर्ज़ देय हो चुका था तो सिक्योरिटी चेक पर भी धारा 138 का केस बन सकता है। यह आपके एग्रीमेंट और तथ्यों पर निर्भर है।' },
        { q: 'मुझे नोटिस मिला ही नहीं, क्या फिर भी केस हो सकता है?', a: 'अगर नोटिस आपके सही पते पर भेजा गया और "इनकार" या "नहीं लिया" लिखकर लौटा, तो कानून इसे तामील मान सकता है। उधार देने वालों के पास अपना पता अपडेट रखें और रजिस्टर्ड डाक लेने से मना न करें।' },
        { q: 'क्या चेक बाउंस केस में गिरफ्तारी होती है?', a: 'आमतौर पर नहीं। यह अपराध जमानती है और केस समन से शुरू होता है। वारंट मुख्य रूप से तब निकलता है जब कोई बार-बार समन अनदेखा करे, इसलिए दी गई तारीखों पर हाज़िर रहें।' },
        { q: 'मुझे दिया गया चेक बाउंस हुआ है, मुझे क्या करना चाहिए?', a: 'रिटर्न मेमो के 30 दिन के अंदर लीगल नोटिस भेजें, नोटिस मिलने से 15 दिन इंतज़ार करें, और उसके बाद एक महीने के अंदर शिकायत दाखिल करें। मूल चेक और मेमो संभालकर रखें; कोई समय सीमा छूटने से केस कमज़ोर हो सकता है।' },
        { q: 'क्या केस दर्ज होने के बाद समझौता हो सकता है?', a: 'हां। किसी भी चरण में लिखित समझौता पेश करके कोर्ट केस बंद कर सकता है। जिला न्यायालय, दुर्ग की लोक अदालतों में भी ऐसे मामले निपटते हैं।' },
        { q: 'मैं भिलाई में रहता हूं, केस कहां चलेगा?', a: 'यह इस पर निर्भर है कि पैसा पाने वाले की बैंक शाखा कहां है, न कि आप कहां रहते हैं। अगर वह शाखा भिलाई, सुपेला, रिसाली या कुम्हारी सहित दुर्ग जिले में कहीं भी है, तो केस जिला न्यायालय, दुर्ग के JMFC कोर्ट में चलता है।' },
      ],
    },
  },
}

export default situation
