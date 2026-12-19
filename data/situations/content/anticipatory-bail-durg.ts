import type { Situation } from '../types'
import { metaBySlug } from '../meta'

const situation: Situation = {
  ...metaBySlug['anticipatory-bail-durg'],
  updated: '2026-12-19',
  keywords: [
    'Supela Bhilai police station case', 'Bhilai lawyer District Court Durg',
    'anticipatory bail Durg', 'agrim jamanat Durg', 'अग्रिम जमानत दुर्ग', 'BNSS 482', 'CrPC 438',
    'anticipatory bail Bhilai', 'Sessions Court Durg bail', 'bail lawyer Durg', 'giraftari se pahle jamanat',
  ],
  content: {
    en: {
      title: 'Anticipatory bail in Durg court (BNSS Section 482, old CrPC 438)',
      metaTitle: 'Anticipatory Bail in Durg Court | BNSS 482 (CrPC 438) Guide',
      metaDescription:
        'Fear of arrest in Durg or Bhilai? How anticipatory bail (agrim jamanat) works in Sessions Court Durg under BNSS 482, documents needed, timeline and what to do in the next 24 hours.',
      answer:
        'If you fear arrest for a non-bailable offence, you can apply for anticipatory bail under BNSS Section 482 (old CrPC 438) — in Durg this is usually filed first in the Sessions Court, Durg, and then in the Chhattisgarh High Court, Bilaspur, if refused. An FIR is not necessary; a reasonable fear of arrest, backed by facts, is enough to apply.',
      caution: 'Do not go into hiding. Being "absconding" is one of the strongest reasons courts refuse bail.',
      steps: [
        { title: 'Find out exactly what is alleged', body: 'Get the FIR number, police station and sections. If an FIR is registered, a copy is usually available online or from the police station; if there is only a complaint or threat, note who complained, when and what was said.' },
        { title: 'Stay where the police can reach you', body: 'Remain at your normal address and keep your phone on. If police call, respond politely and ask for any notice in writing. Leaving town suddenly is treated as a sign of guilt.' },
        { title: 'Do not contact the complainant or witnesses', body: 'Even a well-meant call to "settle the matter" can be shown in court as pressure and can damage your bail application. Let all communication go through an advocate.' },
        { title: 'Collect your side of the story on paper', body: 'Agreements, receipts, bank transfers, WhatsApp chats, call records, medical papers, earlier complaints — anything showing the dispute is civil, exaggerated or false. Keep originals safe and make two photocopies.' },
        { title: 'Get the application drafted and filed', body: 'An anticipatory bail application with an affidavit and your documents is filed in the Sessions Court, Durg. Ask whether urgent mention or interim protection is possible on your facts.' },
        { title: 'Keep a family member informed', body: 'Give one trusted family member the advocate\'s number, the FIR details and copies of your ID, so they can act quickly if police come before the hearing.' },
      ],
      law: [
        { subject: 'Anticipatory bail (bail before arrest)', newLaw: 'BNSS Section 482', oldLaw: 'CrPC Section 438' },
        { subject: 'Regular bail by Sessions Court / High Court', newLaw: 'BNSS Section 483', oldLaw: 'CrPC Section 439' },
        { subject: 'Bail in non-bailable offences by Magistrate', newLaw: 'BNSS Section 480', oldLaw: 'CrPC Section 437' },
        { subject: 'Notice of appearance instead of arrest', newLaw: 'BNSS Section 35(3)', oldLaw: 'CrPC Section 41A' },
        { subject: 'Registration of FIR', newLaw: 'BNSS Section 173', oldLaw: 'CrPC Section 154' },
        { subject: 'Cheating (common in money disputes)', newLaw: 'BNS Section 318', oldLaw: 'IPC Section 420' },
        { subject: 'Cruelty to wife (matrimonial cases)', newLaw: 'BNS Sections 85–86', oldLaw: 'IPC Section 498A' },
      ],
      documents: [
        'FIR copy, or the written complaint / police notice if no FIR yet',
        'Aadhaar card and one more address proof (voter ID, electricity bill, ration card)',
        'Two passport-size photographs',
        'Documents supporting your side — agreements, receipts, bank statements, chats, photos',
        'Details of any earlier cases against you, or a clear statement that there are none',
        'Medical records, if age or illness is relevant',
        'Passport details, if you hold one (courts often ask you to surrender it or not travel abroad)',
      ],
      processIntro:
        'In Durg, anticipatory bail is normally moved first before the Sessions Court in the District Court complex. Timelines depend on the court\'s roster, the police case diary and the seriousness of the allegation, so the stages below are typical, not guaranteed.',
      stages: [
        { label: 'Filing in Sessions Court, Durg', time: 'Day 1–2', detail: 'Application, affidavit and documents are filed. The court issues notice to the Public Prosecutor.' },
        { label: 'Police report / case diary called', time: 'Usually within 3–14 days', detail: 'The court asks the police station for its report or case diary before deciding. In urgent cases the advocate may seek interim protection on the first date.' },
        { label: 'Hearing and arguments', time: 'On the fixed date', detail: 'Both sides argue. The court may direct your presence. It looks at the nature of the accusation, your record and the risk of you fleeing or tampering with evidence.' },
        { label: 'Order', time: 'Same day or within days', detail: 'If allowed, the court sets conditions — joining investigation when called, not contacting witnesses, not leaving India without permission. If you are later arrested, you are released on furnishing the bail bond.' },
        { label: 'If refused: Chhattisgarh High Court, Bilaspur', time: 'Weeks', detail: 'A fresh application under BNSS 482 can be filed in the High Court. This is coordinated with an advocate practising at Bilaspur.' },
      ],
      localNote:
        'For offences punishable with up to 7 years, police are expected to first issue a notice of appearance under BNSS 35(3) rather than arrest automatically, following the Supreme Court\'s Arnesh Kumar guidelines. If you have received such a notice, see the police notice guide as well.',
      faqs: [
        { q: 'Can I apply for anticipatory bail in Durg before an FIR is registered?', a: 'Yes. The Supreme Court has held that an FIR is not a precondition. You must show a reasonable, fact-based fear of arrest — for example a written complaint against you, a police call or notice, or a clear threat to file a case.' },
        { q: 'How long does anticipatory bail take in Sessions Court Durg?', a: 'Commonly a few days to a few weeks, depending on when the police report reaches the court and the court\'s list. Interim protection on the first date is possible in some cases but is never automatic.' },
        { q: 'Can the police arrest me while my application is pending?', a: 'Filing the application does not by itself stop an arrest. Only an interim or final order of the court gives protection. This is why the application should be filed early, with complete documents.' },
        { q: 'Is anticipatory bail available in a 498A / dowry case?', a: 'Yes. Cruelty under BNS Section 85 (old IPC 498A) is non-bailable, and family members named in such FIRs regularly apply for anticipatory bail in Sessions Court Durg. Courts also often refer such matters for mediation.' },
        { q: 'For how long is anticipatory bail valid?', a: 'Following the Supreme Court\'s 2020 Constitution Bench decision in Sushila Aggarwal, protection normally continues till the end of the trial unless the court limits it for specific reasons. You must follow every condition, or it can be cancelled.' },
        { q: 'Sessions Court Durg rejected my application. What next?', a: 'You can file a fresh anticipatory bail application in the Chhattisgarh High Court at Bilaspur. Keep the certified copy of the Sessions Court order — it will be needed.' },
        { q: 'The FIR is at a Bhilai police station. Where is anticipatory bail filed?', a: 'For cases registered at Bhilai area police stations such as Supela, Bhilai Nagar, Chhawni, Jamul or Kumhari, anticipatory bail is generally filed in the Sessions Court at the District Court, Durg, and on rejection in the Chhattisgarh High Court, Bilaspur.' },
      ],
    },
    hi: {
      title: 'दुर्ग कोर्ट में अग्रिम जमानत कैसे मिलेगी? (BNSS धारा 482, पुरानी CrPC 438)',
      metaTitle: 'दुर्ग कोर्ट में अग्रिम जमानत | BNSS 482 (CrPC 438) पूरी जानकारी',
      metaDescription:
        'दुर्ग या भिलाई में गिरफ्तारी का डर है? सत्र न्यायालय दुर्ग में BNSS 482 के तहत अग्रिम जमानत कैसे मिलती है, कौन से दस्तावेज़ चाहिए, कितना समय लगता है और अगले 24 घंटे में क्या करें।',
      answer:
        'अगर आपको किसी गैर-जमानती अपराध में गिरफ्तारी का डर है, तो BNSS धारा 482 (पुरानी CrPC 438) के तहत अग्रिम जमानत की अर्जी दी जा सकती है — दुर्ग में यह आमतौर पर पहले सत्र न्यायालय, दुर्ग में और खारिज होने पर छत्तीसगढ़ हाईकोर्ट, बिलासपुर में लगती है। इसके लिए FIR होना ज़रूरी नहीं; तथ्यों पर आधारित गिरफ्तारी का उचित डर काफी है।',
      caution: 'छिपें या फरार न हों। "फरार" होना जमानत खारिज होने की सबसे बड़ी वजहों में से एक है।',
      steps: [
        { title: 'पता करें कि आरोप क्या है', body: 'FIR नंबर, थाना और धाराएं नोट करें। FIR दर्ज है तो उसकी कॉपी आमतौर पर ऑनलाइन या थाने से मिल जाती है; अगर सिर्फ शिकायत या धमकी है, तो लिख लें किसने, कब और क्या कहा।' },
        { title: 'अपने पते पर ही रहें', body: 'अपने सामान्य पते पर रहें और फ़ोन चालू रखें। पुलिस का फ़ोन आए तो शांति से बात करें और कोई भी नोटिस लिखित में मांगें। अचानक शहर छोड़ना अपराध स्वीकारने जैसा माना जाता है।' },
        { title: 'शिकायतकर्ता या गवाहों से संपर्क न करें', body: '"मामला सुलझाने" के लिए किया गया एक कॉल भी कोर्ट में दबाव डालने के रूप में दिखाया जा सकता है और जमानत बिगाड़ सकता है। सारी बातचीत वकील के माध्यम से करें।' },
        { title: 'अपना पक्ष कागज़ पर इकट्ठा करें', body: 'एग्रीमेंट, रसीदें, बैंक ट्रांसफर, WhatsApp चैट, कॉल रिकॉर्ड, मेडिकल कागज़, पुरानी शिकायतें — जो भी दिखाए कि विवाद सिविल है, बढ़ा-चढ़ाकर बताया गया है या झूठा है। मूल कागज़ सुरक्षित रखें और दो फोटोकॉपी बनाएं।' },
        { title: 'अर्जी तैयार कराकर दाखिल करें', body: 'शपथ पत्र और दस्तावेज़ों के साथ अग्रिम जमानत की अर्जी सत्र न्यायालय, दुर्ग में लगती है। पूछें कि आपके मामले में अर्जेंट सुनवाई या अंतरिम राहत संभव है या नहीं।' },
        { title: 'परिवार के एक सदस्य को पूरी जानकारी दें', body: 'एक भरोसेमंद सदस्य को वकील का नंबर, FIR की जानकारी और आपके ID की कॉपी दे दें, ताकि सुनवाई से पहले पुलिस आए तो वे तुरंत कदम उठा सकें।' },
      ],
      law: [
        { subject: 'अग्रिम जमानत (गिरफ्तारी से पहले जमानत)', newLaw: 'BNSS धारा 482', oldLaw: 'CrPC धारा 438' },
        { subject: 'सत्र न्यायालय / हाईकोर्ट द्वारा नियमित जमानत', newLaw: 'BNSS धारा 483', oldLaw: 'CrPC धारा 439' },
        { subject: 'गैर-जमानती अपराध में मजिस्ट्रेट द्वारा जमानत', newLaw: 'BNSS धारा 480', oldLaw: 'CrPC धारा 437' },
        { subject: 'गिरफ्तारी की जगह हाज़िरी का नोटिस', newLaw: 'BNSS धारा 35(3)', oldLaw: 'CrPC धारा 41A' },
        { subject: 'FIR दर्ज करना', newLaw: 'BNSS धारा 173', oldLaw: 'CrPC धारा 154' },
        { subject: 'धोखाधड़ी (पैसों के विवाद में आम)', newLaw: 'BNS धारा 318', oldLaw: 'IPC धारा 420' },
        { subject: 'पत्नी के साथ क्रूरता (वैवाहिक मामले)', newLaw: 'BNS धारा 85–86', oldLaw: 'IPC धारा 498A' },
      ],
      documents: [
        'FIR की कॉपी, या FIR न होने पर लिखित शिकायत / पुलिस नोटिस',
        'आधार कार्ड और एक और पते का प्रमाण (वोटर ID, बिजली बिल, राशन कार्ड)',
        'दो पासपोर्ट साइज़ फोटो',
        'आपके पक्ष के कागज़ — एग्रीमेंट, रसीदें, बैंक स्टेटमेंट, चैट, फोटो',
        'आपके खिलाफ पहले के किसी केस की जानकारी, या साफ लिखित बयान कि कोई केस नहीं है',
        'उम्र या बीमारी का मुद्दा हो तो मेडिकल रिकॉर्ड',
        'पासपोर्ट हो तो उसकी जानकारी (कोर्ट अक्सर विदेश न जाने की शर्त लगाता है)',
      ],
      processIntro:
        'दुर्ग में अग्रिम जमानत आमतौर पर पहले जिला न्यायालय परिसर स्थित सत्र न्यायालय में लगाई जाती है। समय कोर्ट की सूची, पुलिस की केस डायरी और आरोप की गंभीरता पर निर्भर करता है, इसलिए नीचे दिए चरण सामान्य अनुमान हैं, गारंटी नहीं।',
      stages: [
        { label: 'सत्र न्यायालय, दुर्ग में अर्जी दाखिल', time: 'दिन 1–2', detail: 'अर्जी, शपथ पत्र और दस्तावेज़ दाखिल होते हैं। कोर्ट लोक अभियोजक (सरकारी वकील) को नोटिस जारी करता है।' },
        { label: 'पुलिस रिपोर्ट / केस डायरी मंगाई जाती है', time: 'आमतौर पर 3–14 दिन', detail: 'फैसले से पहले कोर्ट थाने से रिपोर्ट या केस डायरी मंगाता है। अर्जेंट मामलों में वकील पहली तारीख पर ही अंतरिम राहत मांग सकते हैं।' },
        { label: 'सुनवाई और बहस', time: 'तय तारीख पर', detail: 'दोनों पक्ष बहस करते हैं। कोर्ट आपकी उपस्थिति का निर्देश दे सकता है। कोर्ट आरोप की प्रकृति, आपका रिकॉर्ड और फरार होने या सबूत से छेड़छाड़ के खतरे को देखता है।' },
        { label: 'आदेश', time: 'उसी दिन या कुछ दिनों में', detail: 'मंज़ूर होने पर शर्तें लगती हैं — बुलाने पर जांच में शामिल होना, गवाहों से संपर्क न करना, बिना अनुमति देश न छोड़ना। बाद में गिरफ्तारी होती है तो बेल बॉन्ड भरने पर रिहाई हो जाती है।' },
        { label: 'खारिज होने पर: छत्तीसगढ़ हाईकोर्ट, बिलासपुर', time: 'कुछ सप्ताह', detail: 'हाईकोर्ट में BNSS 482 के तहत नई अर्जी लगाई जा सकती है। यह बिलासपुर में प्रैक्टिस करने वाले अधिवक्ता के साथ समन्वय से होता है।' },
      ],
      localNote:
        '7 साल तक की सज़ा वाले अपराधों में पुलिस से अपेक्षा है कि सुप्रीम कोर्ट के अर्नेश कुमार दिशानिर्देशों के अनुसार सीधे गिरफ्तारी के बजाय पहले BNSS 35(3) के तहत हाज़िरी का नोटिस दे। ऐसा नोटिस मिला है तो पुलिस नोटिस वाली गाइड भी पढ़ें।',
      faqs: [
        { q: 'क्या FIR दर्ज होने से पहले दुर्ग में अग्रिम जमानत ले सकते हैं?', a: 'हां। सुप्रीम कोर्ट के अनुसार FIR ज़रूरी शर्त नहीं है। आपको गिरफ्तारी का उचित और तथ्यों पर आधारित डर दिखाना होता है — जैसे आपके खिलाफ लिखित शिकायत, पुलिस का कॉल या नोटिस, या केस करने की स्पष्ट धमकी।' },
        { q: 'सत्र न्यायालय दुर्ग में अग्रिम जमानत में कितना समय लगता है?', a: 'आमतौर पर कुछ दिन से कुछ सप्ताह, यह इस पर निर्भर है कि पुलिस रिपोर्ट कब पहुंचती है और कोर्ट की सूची कैसी है। कुछ मामलों में पहली तारीख पर अंतरिम राहत मिल सकती है, पर यह अपने-आप नहीं मिलती।' },
        { q: 'अर्जी लंबित रहते हुए क्या पुलिस गिरफ्तार कर सकती है?', a: 'सिर्फ अर्जी लगाने से गिरफ्तारी नहीं रुकती। सुरक्षा केवल कोर्ट के अंतरिम या अंतिम आदेश से मिलती है। इसलिए अर्जी जल्दी और पूरे दस्तावेज़ों के साथ लगानी चाहिए।' },
        { q: 'क्या 498A / दहेज केस में अग्रिम जमानत मिलती है?', a: 'हां। BNS धारा 85 (पुरानी IPC 498A) के तहत क्रूरता गैर-जमानती है, और ऐसी FIR में नामजद परिवार के सदस्य सत्र न्यायालय दुर्ग में नियमित रूप से अग्रिम जमानत की अर्जी लगाते हैं। कोर्ट अक्सर ऐसे मामलों को मध्यस्थता के लिए भी भेजता है।' },
        { q: 'अग्रिम जमानत कितने समय तक मान्य रहती है?', a: 'सुप्रीम कोर्ट की 2020 की संविधान पीठ (सुशीला अग्रवाल मामला) के अनुसार सामान्यतः सुरक्षा ट्रायल खत्म होने तक रहती है, जब तक कोर्ट विशेष कारणों से इसे सीमित न करे। हर शर्त का पालन ज़रूरी है, वरना जमानत रद्द हो सकती है।' },
        { q: 'सत्र न्यायालय दुर्ग ने अर्जी खारिज कर दी, अब क्या?', a: 'आप छत्तीसगढ़ हाईकोर्ट, बिलासपुर में अग्रिम जमानत की नई अर्जी लगा सकते हैं। सत्र न्यायालय के आदेश की सत्यापित प्रति संभालकर रखें — वह लगेगी।' },
        { q: 'FIR भिलाई के थाने में है, अग्रिम जमानत कहां लगेगी?', a: 'सुपेला, भिलाई नगर, छावनी, जामुल या कुम्हारी जैसे भिलाई क्षेत्र के थानों में दर्ज मामलों में अग्रिम जमानत आमतौर पर जिला न्यायालय, दुर्ग के सत्र न्यायालय में लगती है, और खारिज होने पर छत्तीसगढ़ हाईकोर्ट, बिलासपुर में।' },
      ],
    },
  },
}

export default situation
