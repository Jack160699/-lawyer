import type { Situation } from '../types'
import { metaBySlug } from '../meta'

// DRAFT: compact version. Expand and set draft:false in meta.ts once reviewed.
const situation: Situation = {
  ...metaBySlug['court-notice-summon-durg'],
  updated: '2026-12-19',
  keywords: ['police notice BNSS 35', '41A notice Durg', 'पुलिस नोटिस', 'court summon Durg', 'कोर्ट समन क्या करें', 'notice of appearance Bhilai'],
  content: {
    en: {
      title: 'Received a police notice (BNSS 35, old 41A) or a court summons in Durg?',
      metaTitle: 'Police Notice (BNSS 35 / 41A) or Court Summons in Durg — What to Do',
      metaDescription: 'Got a police notice to appear under BNSS Section 35(3) (old CrPC 41A) or a court summons in Durg or Bhilai? What it means, whether you can be arrested, and how to respond.',
      answer:
        'A police notice under BNSS Section 35(3) (old CrPC 41A) asks you to appear for questioning instead of being arrested; if you comply and keep complying, police generally cannot arrest you unless they record reasons for it. A court summons means you must appear on the date given — personally, or through an advocate where the court allows — and ignoring it can lead to a warrant.',
      steps: [
        { title: 'Read the notice carefully', body: 'Note who issued it (police station or court), the case or crime number, the sections, and the date, time and place to appear.' },
        { title: 'Do not ignore it', body: 'Failing to comply with a BNSS 35 notice allows police to seek arrest. Ignoring a summons can lead to a bailable or non-bailable warrant and, later, a proclamation.' },
        { title: 'Show it to an advocate before the date', body: 'Whether to appear, what to carry, and whether anticipatory bail is needed depend on the sections and facts.' },
        { title: 'Carry documents and keep copies', body: 'Take your ID and any papers relating to the matter. Keep a copy of the notice and get acknowledgement if you submit anything.' },
        { title: 'If you cannot attend, inform in writing', body: 'Send a written request for another date (police) or apply for exemption from personal appearance through your advocate (court).' },
      ],
      law: [
        { subject: 'Notice of appearance instead of arrest', newLaw: 'BNSS Section 35(3)–(6)', oldLaw: 'CrPC Section 41A' },
        { subject: 'Police summons to a witness', newLaw: 'BNSS Section 179', oldLaw: 'CrPC Section 160' },
        { subject: 'Summons to produce a document', newLaw: 'BNSS Section 94', oldLaw: 'CrPC Section 91' },
        { subject: 'Court summons and its service', newLaw: 'BNSS Sections 63–71', oldLaw: 'CrPC Sections 61–69' },
        { subject: 'Exemption from personal appearance', newLaw: 'BNSS Section 228', oldLaw: 'CrPC Section 205' },
        { subject: 'Proclamation for a person absconding', newLaw: 'BNSS Section 84', oldLaw: 'CrPC Section 82' },
      ],
      documents: [
        'The original notice or summons and a photocopy',
        'Aadhaar and address proof',
        'All documents relating to the matter (agreements, chats, receipts)',
        'Any earlier notices or orders in the same case',
      ],
      processIntro: 'Police notices are answered at the police station named in them. Court summons usually relate to a case pending in a JMFC, CJM, Sessions or Family Court at the District Court, Durg. A civil court summons asks you to appear and file a written statement, normally within 30 days.',
      stages: [
        { label: 'Notice or summons received', time: 'Day 0', detail: 'Note the date of service — time limits run from it.' },
        { label: 'Response or appearance', time: 'On the given date', detail: 'Appear with an advocate; furnish bail bond in court if required.' },
        { label: 'Further dates', time: 'As fixed', detail: 'Attend each date or keep exemption in place. Missing dates is the commonest reason for warrants.' },
      ],
      faqs: [
        { q: 'Can I be arrested if I go to the police station on a BNSS 35 notice?', a: 'If you comply with the notice and continue to comply, the law says you shall not be arrested unless the officer records reasons that arrest is necessary. Going with an advocate is sensible.' },
        { q: 'The summons came on WhatsApp or email. Is it valid?', a: 'BNSS allows electronic service of summons. Check the details with the court or your advocate rather than ignoring it.' },
        { q: 'I missed the court date. What now?', a: 'Act at once. An application can be moved to recall any warrant and explain the absence. Delay makes it harder.' },
      ],
    },
    hi: {
      title: 'दुर्ग में पुलिस नोटिस (BNSS 35, पुरानी 41A) या कोर्ट समन आया है?',
      metaTitle: 'दुर्ग में पुलिस नोटिस (BNSS 35 / 41A) या कोर्ट समन — क्या करें',
      metaDescription: 'दुर्ग या भिलाई में BNSS धारा 35(3) (पुरानी CrPC 41A) के तहत पुलिस नोटिस या कोर्ट का समन आया है? इसका मतलब क्या है, गिरफ्तारी हो सकती है या नहीं, और कैसे जवाब दें।',
      answer:
        'BNSS धारा 35(3) (पुरानी CrPC 41A) का पुलिस नोटिस गिरफ्तारी के बजाय पूछताछ के लिए हाज़िर होने को कहता है; अगर आप पालन करते हैं और करते रहते हैं, तो पुलिस सामान्यतः कारण दर्ज किए बिना गिरफ्तार नहीं कर सकती। कोर्ट समन का मतलब है कि दी गई तारीख पर हाज़िर होना है — स्वयं, या जहां कोर्ट अनुमति दे वहां वकील के माध्यम से — और इसे अनदेखा करने पर वारंट जारी हो सकता है।',
      steps: [
        { title: 'नोटिस ध्यान से पढ़ें', body: 'किसने जारी किया (थाना या कोर्ट), केस या अपराध क्रमांक, धाराएं, और हाज़िर होने की तारीख, समय और जगह नोट करें।' },
        { title: 'अनदेखा न करें', body: 'BNSS 35 नोटिस का पालन न करने पर पुलिस गिरफ्तारी की मांग कर सकती है। समन अनदेखा करने पर जमानती या गैर-जमानती वारंट और बाद में उद्घोषणा हो सकती है।' },
        { title: 'तारीख से पहले वकील को दिखाएं', body: 'हाज़िर होना है या नहीं, क्या साथ ले जाना है, और अग्रिम जमानत की ज़रूरत है या नहीं — यह धाराओं और तथ्यों पर निर्भर है।' },
        { title: 'दस्तावेज़ साथ ले जाएं और कॉपी रखें', body: 'अपना ID और मामले से जुड़े कागज़ ले जाएं। नोटिस की कॉपी रखें और कुछ जमा करें तो पावती लें।' },
        { title: 'न जा सकें तो लिखित में बताएं', body: 'पुलिस को दूसरी तारीख के लिए लिखित अनुरोध भेजें, या कोर्ट में वकील के माध्यम से व्यक्तिगत हाज़िरी से छूट का आवेदन दें।' },
      ],
      law: [
        { subject: 'गिरफ्तारी की जगह हाज़िरी का नोटिस', newLaw: 'BNSS धारा 35(3)–(6)', oldLaw: 'CrPC धारा 41A' },
        { subject: 'गवाह को पुलिस का समन', newLaw: 'BNSS धारा 179', oldLaw: 'CrPC धारा 160' },
        { subject: 'दस्तावेज़ पेश करने का समन', newLaw: 'BNSS धारा 94', oldLaw: 'CrPC धारा 91' },
        { subject: 'कोर्ट समन और उसकी तामील', newLaw: 'BNSS धारा 63–71', oldLaw: 'CrPC धारा 61–69' },
        { subject: 'व्यक्तिगत हाज़िरी से छूट', newLaw: 'BNSS धारा 228', oldLaw: 'CrPC धारा 205' },
        { subject: 'फरार व्यक्ति के लिए उद्घोषणा', newLaw: 'BNSS धारा 84', oldLaw: 'CrPC धारा 82' },
      ],
      documents: [
        'मूल नोटिस या समन और उसकी फोटोकॉपी',
        'आधार और पते का प्रमाण',
        'मामले से जुड़े सारे कागज़ (एग्रीमेंट, चैट, रसीदें)',
        'उसी केस के पुराने नोटिस या आदेश',
      ],
      processIntro: 'पुलिस नोटिस का जवाब उसमें लिखे थाने में दिया जाता है। कोर्ट समन आमतौर पर जिला न्यायालय, दुर्ग की JMFC, CJM, सत्र या कुटुंब न्यायालय में लंबित केस से जुड़ा होता है। सिविल कोर्ट का समन हाज़िर होकर आमतौर पर 30 दिन में जवाबदावा दाखिल करने को कहता है।',
      stages: [
        { label: 'नोटिस या समन मिला', time: 'दिन 0', detail: 'तामील की तारीख नोट करें — समय सीमाएं उसी से गिनी जाती हैं।' },
        { label: 'जवाब या हाज़िरी', time: 'दी गई तारीख पर', detail: 'वकील के साथ हाज़िर हों; ज़रूरत हो तो कोर्ट में बेल बॉन्ड भरें।' },
        { label: 'आगे की तारीखें', time: 'जैसी तय हों', detail: 'हर तारीख पर हाज़िर रहें या छूट जारी रखें। तारीख छूटना वारंट की सबसे आम वजह है।' },
      ],
      faqs: [
        { q: 'BNSS 35 नोटिस पर थाने जाने से क्या गिरफ्तारी हो सकती है?', a: 'अगर आप नोटिस का पालन करते हैं और करते रहते हैं, तो कानून कहता है कि जब तक अधिकारी गिरफ्तारी ज़रूरी होने का कारण दर्ज न करे, गिरफ्तारी नहीं होगी। वकील के साथ जाना समझदारी है।' },
        { q: 'समन WhatsApp या ईमेल पर आया है, क्या यह मान्य है?', a: 'BNSS इलेक्ट्रॉनिक माध्यम से समन तामील की अनुमति देता है। अनदेखा करने के बजाय कोर्ट या अपने वकील से विवरण जांच लें।' },
        { q: 'मेरी कोर्ट की तारीख छूट गई, अब क्या?', a: 'तुरंत कदम उठाएं। वारंट वापस लेने और अनुपस्थिति का कारण बताने के लिए आवेदन लगाया जा सकता है। देरी से मुश्किल बढ़ती है।' },
      ],
    },
  },
}

export default situation
