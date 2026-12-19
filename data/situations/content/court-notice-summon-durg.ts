import type { Situation } from '../types'
import { metaBySlug } from '../meta'

const situation: Situation = {
  ...metaBySlug['court-notice-summon-durg'],
  updated: '2026-12-19',
  keywords: [
    'police notice BNSS 35 Durg', '41A notice reply', 'पुलिस नोटिस आया क्या करें', 'court summons Durg', 'समन आया दुर्ग कोर्ट',
    'BNSS 179 notice witness', 'thana notice Bhilai', 'civil court summons written statement', 'warrant after summons Durg',
  ],
  content: {
    en: {
      title: 'Received a police notice or court summons in Durg-Bhilai? What it means and what to do',
      metaTitle: 'Police Notice (BNSS 35 / 41A) or Court Summons in Durg, Bhilai — What to Do',
      metaDescription:
        'Got a police notice under BNSS 35(3) (old CrPC 41A), a witness notice, or a court summons in Durg or Bhilai? Understand the type, the deadline, and how to respond so it does not turn into arrest or a warrant.',
      answer:
        'First identify what you have received: a police notice to appear as an accused under BNSS 35(3) (old CrPC 41A), a police notice to give information as a witness under BNSS 179 (old CrPC 160), or a summons from a criminal or civil court. Each has a different deadline and risk, but the rule is the same: do not ignore it. Complying with a BNSS 35 notice usually means you are not arrested, while ignoring a court summons can lead to a warrant.',
      caution: 'Never ignore a notice or summons, and never sign a statement at the police station that you have not read. Take your advocate\'s advice before appearing, especially on a BNSS 35(3) notice.',
      steps: [
        { title: 'Identify the type of notice', body: 'Look at the heading and the section printed on it: BNSS 35(3) / CrPC 41A (appearance as accused), BNSS 179 / CrPC 160 (witness), a court summons with a case number, or a lawyer\'s legal notice. Photograph every page, including the envelope.' },
        { title: 'Note the date, time and place to appear', body: 'Write down the date and time given, the police station or court, the case or crime number and the officer\'s name. If the date is impossible for a genuine reason, ask in writing for another date before it passes.' },
        { title: 'Show it to an advocate before appearing', body: 'The advocate can find out the FIR and sections, tell you whether anticipatory bail is advisable before you go, and prepare a short written reply or documents to hand over.' },
        { title: 'Appear and cooperate, with documents', body: 'For a BNSS 35(3) notice, appearing and cooperating with the investigation generally protects you from arrest. Carry ID, a copy of the notice and relevant papers. Ask for an acknowledgement that you appeared.' },
        { title: 'For a court summons, attend on the date', body: 'In a criminal summons case, appear with your advocate and furnish a bail bond if required. In a civil suit, file your written statement on time; the normal limit is 30 days, extendable only up to 90 days.' },
        { title: 'Keep a record of everything', body: 'Keep copies of the notice, your reply, the acknowledgement, and the dates you appeared. These prove your cooperation if the matter goes to court later.' },
      ],
      law: [
        { subject: 'Notice of appearance to a person instead of arrest', newLaw: 'BNSS Section 35(3)–(6)', oldLaw: 'CrPC Section 41A' },
        { subject: 'Police notice to a witness to attend', newLaw: 'BNSS Section 179', oldLaw: 'CrPC Section 160' },
        { subject: 'Form and service of court summons (electronic service allowed)', newLaw: 'BNSS Sections 63, 64', oldLaw: 'CrPC Sections 61, 62' },
        { subject: 'Warrant in place of or after summons', newLaw: 'BNSS Section 90', oldLaw: 'CrPC Section 87' },
        { subject: 'Proclamation for a person absconding', newLaw: 'BNSS Section 84', oldLaw: 'CrPC Section 82' },
        { subject: 'Exemption from personal appearance', newLaw: 'BNSS Section 228', oldLaw: 'CrPC Section 205' },
        { subject: 'Civil suit summons and written statement', newLaw: 'CPC Order V and Order VIII Rule 1', oldLaw: 'Unchanged' },
      ],
      documents: [
        'The notice or summons, all pages, with the envelope',
        'Aadhaar and address proof',
        'FIR copy, if available, or the complaint that led to the notice',
        'Documents supporting your side: agreements, receipts, bank statements, chats',
        'Any earlier notices, replies or acknowledgements',
        'Medical certificate, if you cannot appear because of illness',
        'Anticipatory bail order, if already obtained',
      ],
      processIntro:
        'How it runs depends on who sent the notice. Police notices are handled at the police station named in them; criminal summons come from the Magistrate or Sessions courts at the District Court, Durg; civil summons come from the civil courts there. The stages below show the common path for a police notice.',
      stages: [
        { label: 'Notice received', time: 'Day 0', detail: 'Read the section and the date to appear. Contact an advocate the same day.' },
        { label: 'Legal check before appearance', time: 'Day 1–3', detail: 'FIR and sections are checked. If arrest is a real risk, anticipatory bail may be filed in the Sessions Court, Durg before the date.' },
        { label: 'Appearance at the police station', time: 'Date in the notice', detail: 'You appear, answer questions and hand over documents. If you comply and cooperate, arrest is generally not made unless the officer records reasons.' },
        { label: 'Further notices or charge-sheet', time: 'Weeks to months', detail: 'Police may call you again or file a charge-sheet. Keep attending when asked.' },
        { label: 'Court summons and first appearance', time: 'After the charge-sheet', detail: 'The court issues summons. You appear with your advocate and furnish a bail bond where needed. Regular appearance avoids a warrant.' },
      ],
      localNote:
        'In 2025 the Supreme Court directed that BNSS 35 notices should be served in the manner the law prescribes and not through WhatsApp or other electronic means. Women, boys under 15, elderly men and persons with disabilities or serious illness are generally to be questioned at their place of residence when called as witnesses.',
      faqs: [
        { q: 'Will I be arrested if I go to the police station on a BNSS 35 notice?', a: 'If you comply with the notice and cooperate, the law says you should not be arrested unless the officer records reasons that arrest is necessary. If you are worried, speak to an advocate about anticipatory bail before the date.' },
        { q: 'What happens if I ignore a BNSS 35(3) notice?', a: 'Failure to comply can give the police grounds to arrest you for the offence mentioned. It also weakens a later bail application. It is always better to appear or seek a new date in writing.' },
        { q: 'The police called me on the phone. Is that a valid notice?', a: 'A proper notice is in writing. You can politely ask for a written notice, but do not ignore the call; inform an advocate and keep a note of the number, date and what was said.' },
        { q: 'What if I miss the date on a court summons?', a: 'The court can issue a bailable or non-bailable warrant. If you missed it for a genuine reason, apply through an advocate as soon as possible to recall the warrant and explain the absence.' },
        { q: 'Can I be exempted from appearing in court every time?', a: 'In suitable cases the court can allow your advocate to appear for you and exempt you from personal appearance on some dates, especially if you live far away, are elderly or unwell.' },
        { q: 'I got a legal notice from a lawyer, not from police or court. Must I reply?', a: 'A lawyer\'s legal notice is not a court order, but replying through an advocate is usually wise because the reply records your side before any case is filed.' },
        { q: 'The notice is from a Bhilai police station. Where do I go?', a: 'You appear at the police station named in the notice, such as Supela, Bhilai Nagar, Chhawni, Jamul or Kumhari. If the matter reaches court, it is generally heard at the District Court, Durg.' },
      ],
    },
    hi: {
      title: 'दुर्ग-भिलाई में पुलिस नोटिस या कोर्ट समन आया? इसका मतलब और क्या करें',
      metaTitle: 'दुर्ग, भिलाई में पुलिस नोटिस (BNSS 35 / 41A) या कोर्ट समन — क्या करें',
      metaDescription:
        'दुर्ग या भिलाई में BNSS 35(3) (पुरानी CrPC 41A) का पुलिस नोटिस, गवाह का नोटिस या कोर्ट समन मिला? नोटिस का प्रकार, समय सीमा और जवाब का सही तरीका समझें ताकि गिरफ्तारी या वारंट की नौबत न आए।',
      answer:
        'पहले पहचानें कि आपको क्या मिला है: आरोपी के रूप में हाज़िर होने का पुलिस नोटिस BNSS 35(3) (पुरानी CrPC 41A), गवाह के रूप में जानकारी देने का पुलिस नोटिस BNSS 179 (पुरानी CrPC 160), या आपराधिक या सिविल कोर्ट का समन। हर एक की समय सीमा और जोखिम अलग है, पर नियम एक है: इसे अनदेखा न करें। BNSS 35 नोटिस का पालन करने पर आमतौर पर गिरफ्तारी नहीं होती, जबकि कोर्ट समन अनदेखा करने पर वारंट निकल सकता है।',
      caution: 'नोटिस या समन कभी अनदेखा न करें, और थाने में बिना पढ़े किसी बयान पर हस्ताक्षर न करें। हाज़िर होने से पहले, खासकर BNSS 35(3) नोटिस पर, वकील की सलाह लें।',
      steps: [
        { title: 'नोटिस का प्रकार पहचानें', body: 'शीर्षक और छपी धारा देखें: BNSS 35(3) / CrPC 41A (आरोपी के रूप में हाज़िरी), BNSS 179 / CrPC 160 (गवाह), केस नंबर वाला कोर्ट समन, या किसी वकील का लीगल नोटिस। लिफाफे सहित हर पन्ने की फोटो लें।' },
        { title: 'हाज़िर होने की तारीख, समय और जगह नोट करें', body: 'दी गई तारीख और समय, थाना या कोर्ट, केस या अपराध नंबर और अधिकारी का नाम लिखें। वास्तविक कारण से उस दिन जाना संभव न हो तो तारीख निकलने से पहले लिखित में दूसरी तारीख मांगें।' },
        { title: 'हाज़िर होने से पहले वकील को दिखाएं', body: 'वकील FIR और धाराएं पता कर सकते हैं, बता सकते हैं कि जाने से पहले अग्रिम जमानत लेना ठीक है या नहीं, और सौंपने के लिए छोटा लिखित जवाब या दस्तावेज़ तैयार कर सकते हैं।' },
        { title: 'दस्तावेज़ों के साथ हाज़िर होकर सहयोग करें', body: 'BNSS 35(3) नोटिस पर हाज़िर होना और जांच में सहयोग करना आमतौर पर गिरफ्तारी से बचाता है। ID, नोटिस की कॉपी और ज़रूरी कागज़ साथ रखें। हाज़िर होने की पावती मांगें।' },
        { title: 'कोर्ट समन पर तारीख पर पहुंचें', body: 'आपराधिक समन केस में वकील के साथ हाज़िर हों और ज़रूरत हो तो बेल बॉन्ड भरें। सिविल केस में समय पर जवाबदावा (लिखित कथन) दाखिल करें; सामान्य सीमा 30 दिन है, जो अधिकतम 90 दिन तक ही बढ़ती है।' },
        { title: 'हर चीज़ का रिकॉर्ड रखें', body: 'नोटिस, अपने जवाब, पावती और हाज़िर होने की तारीखों की कॉपी रखें। मामला बाद में कोर्ट पहुंचे तो ये आपके सहयोग का प्रमाण बनते हैं।' },
      ],
      law: [
        { subject: 'गिरफ्तारी की जगह हाज़िरी का नोटिस', newLaw: 'BNSS धारा 35(3)–(6)', oldLaw: 'CrPC धारा 41A' },
        { subject: 'गवाह को हाज़िर होने का पुलिस नोटिस', newLaw: 'BNSS धारा 179', oldLaw: 'CrPC धारा 160' },
        { subject: 'कोर्ट समन का प्रारूप और तामील (इलेक्ट्रॉनिक तामील की अनुमति)', newLaw: 'BNSS धारा 63, 64', oldLaw: 'CrPC धारा 61, 62' },
        { subject: 'समन की जगह या समन के बाद वारंट', newLaw: 'BNSS धारा 90', oldLaw: 'CrPC धारा 87' },
        { subject: 'फरार व्यक्ति के लिए उद्घोषणा', newLaw: 'BNSS धारा 84', oldLaw: 'CrPC धारा 82' },
        { subject: 'व्यक्तिगत हाज़िरी से छूट', newLaw: 'BNSS धारा 228', oldLaw: 'CrPC धारा 205' },
        { subject: 'सिविल केस का समन और जवाबदावा', newLaw: 'CPC आदेश V और आदेश VIII नियम 1', oldLaw: 'अपरिवर्तित' },
      ],
      documents: [
        'नोटिस या समन के सभी पन्ने, लिफाफे सहित',
        'आधार और पते का प्रमाण',
        'उपलब्ध हो तो FIR की कॉपी, या वह शिकायत जिससे नोटिस आया',
        'अपने पक्ष के कागज़: एग्रीमेंट, रसीदें, बैंक स्टेटमेंट, चैट',
        'पहले के नोटिस, जवाब या पावती',
        'बीमारी के कारण हाज़िर न हो सकें तो मेडिकल सर्टिफिकेट',
        'अग्रिम जमानत पहले से ली हो तो उसका आदेश',
      ],
      processIntro:
        'प्रक्रिया इस पर निर्भर है कि नोटिस किसने भेजा। पुलिस नोटिस उसमें लिखे थाने में संभाले जाते हैं; आपराधिक समन जिला न्यायालय, दुर्ग के मजिस्ट्रेट या सत्र न्यायालय से आते हैं; सिविल समन वहीं के सिविल न्यायालयों से आते हैं। नीचे पुलिस नोटिस का सामान्य रास्ता दिया है।',
      stages: [
        { label: 'नोटिस मिला', time: 'दिन 0', detail: 'धारा और हाज़िर होने की तारीख पढ़ें। उसी दिन वकील से संपर्क करें।' },
        { label: 'हाज़िरी से पहले कानूनी जांच', time: 'दिन 1–3', detail: 'FIR और धाराएं देखी जाती हैं। गिरफ्तारी का वास्तविक खतरा हो तो तारीख से पहले सत्र न्यायालय, दुर्ग में अग्रिम जमानत लगाई जा सकती है।' },
        { label: 'थाने में हाज़िरी', time: 'नोटिस में दी तारीख', detail: 'आप हाज़िर होकर सवालों के जवाब देते हैं और दस्तावेज़ सौंपते हैं। पालन और सहयोग करने पर, अधिकारी कारण दर्ज न करें तो, आमतौर पर गिरफ्तारी नहीं होती।' },
        { label: 'आगे के नोटिस या चार्जशीट', time: 'कुछ सप्ताह से महीने', detail: 'पुलिस दोबारा बुला सकती है या चार्जशीट दाखिल कर सकती है। बुलाने पर जाते रहें।' },
        { label: 'कोर्ट समन और पहली हाज़िरी', time: 'चार्जशीट के बाद', detail: 'कोर्ट समन जारी करता है। आप वकील के साथ हाज़िर होते हैं और ज़रूरत हो तो बेल बॉन्ड भरते हैं। नियमित हाज़िरी से वारंट नहीं निकलता।' },
      ],
      localNote:
        '2025 में सुप्रीम कोर्ट ने निर्देश दिया कि BNSS 35 के नोटिस कानून में बताए तरीके से ही तामील हों, WhatsApp या अन्य इलेक्ट्रॉनिक माध्यम से नहीं। गवाह के रूप में बुलाए जाने पर महिलाओं, 15 साल से कम उम्र के लड़कों, बुज़ुर्ग पुरुषों और दिव्यांग या गंभीर रूप से बीमार व्यक्तियों से सामान्यतः उनके निवास पर ही पूछताछ का प्रावधान है।',
      faqs: [
        { q: 'BNSS 35 नोटिस पर थाने जाने पर क्या गिरफ्तारी होगी?', a: 'नोटिस का पालन और सहयोग करने पर कानून कहता है कि गिरफ्तारी नहीं होनी चाहिए, जब तक अधिकारी गिरफ्तारी ज़रूरी होने के कारण दर्ज न करें। चिंता हो तो तारीख से पहले वकील से अग्रिम जमानत के बारे में बात करें।' },
        { q: 'BNSS 35(3) नोटिस अनदेखा करने पर क्या होगा?', a: 'पालन न करने से पुलिस को लिखे अपराध में गिरफ्तारी का आधार मिल सकता है, और बाद में जमानत की अर्जी भी कमज़ोर होती है। हाज़िर होना या लिखित में नई तारीख मांगना हमेशा बेहतर है।' },
        { q: 'पुलिस ने फ़ोन पर बुलाया, क्या यह वैध नोटिस है?', a: 'सही नोटिस लिखित में होता है। आप विनम्रता से लिखित नोटिस मांग सकते हैं, पर फ़ोन को अनदेखा न करें; वकील को बताएं और नंबर, तारीख और बातचीत नोट कर लें।' },
        { q: 'कोर्ट समन की तारीख छूट गई तो क्या होगा?', a: 'कोर्ट जमानती या गैर-जमानती वारंट जारी कर सकता है। वास्तविक कारण से तारीख छूटी हो तो जल्द से जल्द वकील के माध्यम से वारंट निरस्त कराने की अर्जी लगाएं और गैरहाज़िरी का कारण बताएं।' },
        { q: 'क्या हर तारीख पर कोर्ट जाने से छूट मिल सकती है?', a: 'उपयुक्त मामलों में कोर्ट आपके वकील को आपकी ओर से हाज़िर होने दे सकता है और कुछ तारीखों पर व्यक्तिगत हाज़िरी से छूट दे सकता है, खासकर अगर आप दूर रहते हैं, बुज़ुर्ग हैं या बीमार हैं।' },
        { q: 'मुझे पुलिस या कोर्ट नहीं, किसी वकील का लीगल नोटिस मिला है। क्या जवाब देना ज़रूरी है?', a: 'वकील का लीगल नोटिस कोर्ट का आदेश नहीं है, पर वकील के माध्यम से जवाब देना आमतौर पर समझदारी है, क्योंकि केस दर्ज होने से पहले आपका पक्ष रिकॉर्ड पर आ जाता है।' },
        { q: 'नोटिस भिलाई के थाने से आया है, कहां जाना होगा?', a: 'आपको नोटिस में लिखे थाने में हाज़िर होना है, जैसे सुपेला, भिलाई नगर, छावनी, जामुल या कुम्हारी। मामला कोर्ट पहुंचे तो आमतौर पर जिला न्यायालय, दुर्ग में चलता है।' },
      ],
    },
  },
}

export default situation
