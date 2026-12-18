import type { Situation } from '../types'
import { metaBySlug } from '../meta'

// DRAFT: compact version. Expand and set draft:false in meta.ts once reviewed.
const situation: Situation = {
  ...metaBySlug['domestic-violence-498a-durg'],
  updated: '2026-12-19',
  keywords: ['498A case Durg', 'दहेज प्रताड़ना केस', 'BNS 85 cruelty', '498A anticipatory bail Durg', 'family dispute lawyer Bhilai', 'DV Act Durg'],
  content: {
    en: {
      title: '498A / BNS matrimonial and domestic dispute cases in Durg',
      metaTitle: '498A (BNS 85) Dowry or Family Dispute Case in Durg — What to Do',
      metaDescription: 'FIR for cruelty or dowry harassment (old IPC 498A, now BNS 85) filed in Durg or Bhilai? Anticipatory bail for family members, mediation, DV Act and maintenance — steps and documents.',
      answer:
        'Cruelty by a husband or his relatives, earlier IPC Section 498A, is now BNS Section 85 (with "cruelty" defined in Section 86); it is cognizable and non-bailable, so family members named in such an FIR commonly apply for anticipatory bail in Sessions Court Durg. Because punishment is up to 3 years, police are expected to issue a notice of appearance rather than arrest automatically, and many such matters are referred to counselling or mediation.',
      caution: 'If you are a woman facing violence right now, call 112. The women\'s helpline 181 and the One Stop Centre (Sakhi) in Durg also give help, shelter and legal support.',
      steps: [
        { title: 'Get the FIR copy and list who is named', body: 'Note the police station (often the Mahila Thana), crime number, sections and every family member named.' },
        { title: 'Do not confront the complainant', body: 'Avoid calls, visits or social media posts about the dispute. They can be used to oppose bail.' },
        { title: 'Keep your evidence', body: 'Wedding and gift records, bank transfers, chats, call logs, earlier complaints or settlements, and proof of where each family member lives.' },
        { title: 'Apply for anticipatory bail where needed', body: 'Named relatives who fear arrest can apply in the Sessions Court, Durg. Elderly or distant relatives are often in a different position from the husband.' },
        { title: 'Take counselling and mediation seriously', body: 'Courts and police often refer the matter for counselling or mediation. A respectful, documented approach there helps whichever way the case goes.' },
      ],
      law: [
        { subject: 'Cruelty by husband or relatives', newLaw: 'BNS Sections 85, 86', oldLaw: 'IPC Section 498A' },
        { subject: 'Dowry death', newLaw: 'BNS Section 80', oldLaw: 'IPC Section 304B' },
        { subject: 'Giving or demanding dowry', newLaw: 'Dowry Prohibition Act, Sections 3, 4', oldLaw: 'Unchanged' },
        { subject: 'Protection, residence and monetary relief', newLaw: 'Protection of Women from Domestic Violence Act, 2005, Section 12', oldLaw: 'Unchanged' },
        { subject: 'Maintenance for wife, children, parents', newLaw: 'BNSS Section 144', oldLaw: 'CrPC Section 125' },
        { subject: 'Anticipatory bail', newLaw: 'BNSS Section 482', oldLaw: 'CrPC Section 438' },
      ],
      documents: [
        'FIR copy or complaint / notice received',
        'Marriage certificate or wedding invitation and photos',
        'Bank statements and receipts relating to gifts or transfers',
        'Chats, call records and any earlier written settlement',
        'Aadhaar and address proof of each named family member',
      ],
      processIntro: 'Criminal cases under BNS 85 are tried by the Magistrate courts at Durg; anticipatory bail goes to the Sessions Court, Durg. Domestic violence applications are heard by the Magistrate, and maintenance and divorce matters by the Family Court, Durg.',
      stages: [
        { label: 'Complaint, counselling and FIR', time: 'Days to weeks', detail: 'Mahila Thana often attempts counselling before or after registering the FIR.' },
        { label: 'Anticipatory bail in Sessions Court', time: 'Days to weeks', detail: 'For family members who fear arrest.' },
        { label: 'Charge-sheet and trial in Magistrate court', time: 'Months to years', detail: 'Settlement is possible; quashing on settlement can be sought in the High Court in suitable cases.' },
      ],
      faqs: [
        { q: 'Can all family members be arrested in a 498A case?', a: 'Courts have repeatedly warned against arresting distant relatives on general allegations. Each person\'s role is examined, and anticipatory bail is often granted to relatives against whom there are no specific allegations.' },
        { q: 'Can a 498A case be withdrawn after a settlement?', a: 'Cruelty under BNS 85 is generally not compoundable by the parties themselves, but the High Court can quash proceedings after a genuine settlement in suitable cases.' },
        { q: 'Is a domestic violence (DV Act) case the same as 498A?', a: 'No. A DV Act case is mainly for civil relief — protection, residence, maintenance and compensation — and is heard by the Magistrate. A 498A/BNS 85 case is a criminal prosecution.' },
      ],
    },
    hi: {
      title: 'दुर्ग में 498A / BNS दहेज प्रताड़ना और पारिवारिक विवाद केस',
      metaTitle: 'दुर्ग में 498A (BNS 85) दहेज या पारिवारिक विवाद केस — क्या करें',
      metaDescription: 'दुर्ग या भिलाई में क्रूरता या दहेज प्रताड़ना (पुरानी IPC 498A, अब BNS 85) की FIR हुई है? परिवार के सदस्यों की अग्रिम जमानत, मध्यस्थता, DV एक्ट और भरण-पोषण — कदम और दस्तावेज़।',
      answer:
        'पति या उसके रिश्तेदारों द्वारा क्रूरता, जो पहले IPC धारा 498A थी, अब BNS धारा 85 है ("क्रूरता" की परिभाषा धारा 86 में); यह संज्ञेय और गैर-जमानती है, इसलिए ऐसी FIR में नामजद परिवार के सदस्य आमतौर पर सत्र न्यायालय दुर्ग में अग्रिम जमानत लगाते हैं। सज़ा 3 साल तक होने के कारण पुलिस से अपेक्षा है कि सीधी गिरफ्तारी के बजाय हाज़िरी का नोटिस दे, और ऐसे कई मामले परामर्श या मध्यस्थता के लिए भेजे जाते हैं।',
      caution: 'अगर आप महिला हैं और अभी हिंसा झेल रही हैं, तो 112 पर कॉल करें। महिला हेल्पलाइन 181 और दुर्ग का सखी वन स्टॉप सेंटर भी मदद, आश्रय और कानूनी सहायता देते हैं।',
      steps: [
        { title: 'FIR की कॉपी लें और नामजद लोगों की सूची बनाएं', body: 'थाना (अक्सर महिला थाना), अपराध क्रमांक, धाराएं और नामजद हर सदस्य का नाम नोट करें।' },
        { title: 'शिकायतकर्ता से टकराव न करें', body: 'विवाद को लेकर कॉल, मुलाकात या सोशल मीडिया पोस्ट से बचें। इनका उपयोग जमानत के विरोध में हो सकता है।' },
        { title: 'अपने सबूत संभालें', body: 'शादी और उपहारों के रिकॉर्ड, बैंक ट्रांसफर, चैट, कॉल लॉग, पुरानी शिकायतें या समझौते, और हर सदस्य कहां रहता है इसका प्रमाण।' },
        { title: 'ज़रूरत हो तो अग्रिम जमानत लगाएं', body: 'गिरफ्तारी से डरने वाले नामजद रिश्तेदार सत्र न्यायालय, दुर्ग में अर्जी लगा सकते हैं। बुज़ुर्ग या दूर रहने वाले रिश्तेदारों की स्थिति अक्सर पति से अलग होती है।' },
        { title: 'परामर्श और मध्यस्थता को गंभीरता से लें', body: 'कोर्ट और पुलिस अक्सर मामला परामर्श या मध्यस्थता के लिए भेजते हैं। वहां सम्मानजनक और दस्तावेज़ी रवैया केस किसी भी दिशा में जाए, मदद करता है।' },
      ],
      law: [
        { subject: 'पति या रिश्तेदारों द्वारा क्रूरता', newLaw: 'BNS धारा 85, 86', oldLaw: 'IPC धारा 498A' },
        { subject: 'दहेज मृत्यु', newLaw: 'BNS धारा 80', oldLaw: 'IPC धारा 304B' },
        { subject: 'दहेज लेना या मांगना', newLaw: 'दहेज प्रतिषेध अधिनियम, धारा 3, 4', oldLaw: 'अपरिवर्तित' },
        { subject: 'संरक्षण, निवास और आर्थिक राहत', newLaw: 'घरेलू हिंसा से महिलाओं का संरक्षण अधिनियम, 2005, धारा 12', oldLaw: 'अपरिवर्तित' },
        { subject: 'पत्नी, बच्चों, माता-पिता का भरण-पोषण', newLaw: 'BNSS धारा 144', oldLaw: 'CrPC धारा 125' },
        { subject: 'अग्रिम जमानत', newLaw: 'BNSS धारा 482', oldLaw: 'CrPC धारा 438' },
      ],
      documents: [
        'FIR की कॉपी या मिली शिकायत / नोटिस',
        'विवाह प्रमाणपत्र या शादी का कार्ड और फोटो',
        'उपहार या ट्रांसफर से जुड़े बैंक स्टेटमेंट और रसीदें',
        'चैट, कॉल रिकॉर्ड और पहले का कोई लिखित समझौता',
        'हर नामजद सदस्य का आधार और पते का प्रमाण',
      ],
      processIntro: 'BNS 85 के आपराधिक मामले दुर्ग की मजिस्ट्रेट कोर्ट में चलते हैं; अग्रिम जमानत सत्र न्यायालय, दुर्ग में। घरेलू हिंसा के आवेदन मजिस्ट्रेट सुनते हैं, और भरण-पोषण व तलाक के मामले कुटुंब न्यायालय, दुर्ग।',
      stages: [
        { label: 'शिकायत, परामर्श और FIR', time: 'दिनों से सप्ताहों', detail: 'महिला थाना अक्सर FIR से पहले या बाद में परामर्श का प्रयास करता है।' },
        { label: 'सत्र न्यायालय में अग्रिम जमानत', time: 'दिनों से सप्ताहों', detail: 'गिरफ्तारी से डरने वाले परिवार के सदस्यों के लिए।' },
        { label: 'चार्जशीट और मजिस्ट्रेट कोर्ट में ट्रायल', time: 'महीनों से वर्षों', detail: 'समझौता संभव है; उपयुक्त मामलों में समझौते के आधार पर हाईकोर्ट से केस रद्द कराने की मांग की जा सकती है।' },
      ],
      faqs: [
        { q: 'क्या 498A केस में पूरे परिवार को गिरफ्तार किया जा सकता है?', a: 'अदालतें बार-बार सामान्य आरोपों पर दूर के रिश्तेदारों की गिरफ्तारी के खिलाफ चेतावनी दे चुकी हैं। हर व्यक्ति की भूमिका देखी जाती है, और जिन रिश्तेदारों पर विशिष्ट आरोप नहीं हैं उन्हें अक्सर अग्रिम जमानत मिल जाती है।' },
        { q: 'क्या समझौते के बाद 498A केस वापस हो सकता है?', a: 'BNS 85 के तहत क्रूरता आमतौर पर पक्षकार स्वयं राजीनामा नहीं कर सकते, पर उपयुक्त मामलों में वास्तविक समझौते के बाद हाईकोर्ट कार्यवाही रद्द कर सकता है।' },
        { q: 'क्या घरेलू हिंसा (DV एक्ट) केस और 498A एक ही हैं?', a: 'नहीं। DV एक्ट केस मुख्य रूप से सिविल राहत — संरक्षण, निवास, भरण-पोषण और मुआवज़ा — के लिए है और मजिस्ट्रेट सुनते हैं। 498A/BNS 85 आपराधिक अभियोजन है।' },
      ],
    },
  },
}

export default situation
