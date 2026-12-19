import type { Situation } from '../types'
import { metaBySlug } from '../meta'

const situation: Situation = {
  ...metaBySlug['domestic-violence-498a-durg'],
  updated: '2026-12-19',
  keywords: [
    '498A case Durg', 'दहेज प्रताड़ना केस दुर्ग', 'BNS 85 cruelty case', '498A anticipatory bail Durg', 'family dispute lawyer Bhilai',
    'DV Act case Durg', 'maintenance case Family Court Durg', 'Mahila Thana Durg complaint', '498A quashing Bilaspur High Court',
  ],
  content: {
    en: {
      title: '498A (now BNS 85) dowry, cruelty or family dispute case in Durg-Bhilai: what to do',
      metaTitle: '498A / BNS 85 Dowry or Family Case in Durg, Bhilai — Bail, Mediation, DV Act',
      metaDescription:
        'FIR or complaint for cruelty or dowry harassment (old IPC 498A, now BNS 85) in Durg or Bhilai? Anticipatory bail for family members, counselling, DV Act, maintenance and quashing — steps and documents.',
      answer:
        'Cruelty by a husband or his relatives, earlier IPC Section 498A, is now BNS Section 85, with "cruelty" defined in Section 86. It is cognizable and non-bailable, so relatives named in such an FIR commonly apply for anticipatory bail in the Sessions Court, Durg. Because the maximum punishment is 3 years, police are expected to issue a notice of appearance instead of arresting automatically, and many such complaints first go to counselling.',
      caution: 'If you are a woman facing violence right now, call 112. The women\'s helpline 181 and the Sakhi One Stop Centre in Durg give shelter, medical, police and legal help free of cost.',
      steps: [
        { title: 'Get the complaint or FIR copy and list who is named', body: 'Note the police station (often the Mahila Thana or the local thana in Bhilai or Durg), the crime or complaint number, the sections and every family member named. A complaint that is still at the counselling stage is different from a registered FIR.' },
        { title: 'Do not contact or confront the complainant', body: 'Avoid calls, visits, messages through relatives and social media posts about the dispute. These are often produced in court to oppose bail or to show pressure. Keep all communication through advocates or the counselling centre.' },
        { title: 'Preserve your evidence', body: 'Wedding and gift records, bank transfers, chats, call logs, earlier complaints, written settlements, and proof of where each family member actually lives and works. For relatives who live in another city, proof of residence matters a lot.' },
        { title: 'Apply for anticipatory bail where needed', body: 'Named relatives who fear arrest can apply in the Sessions Court, Durg under BNSS 482. Elderly parents, married sisters and distant relatives against whom there are only general allegations are often in a different position from the husband.' },
        { title: 'Attend counselling and mediation seriously', body: 'Police, Family Court and Magistrate courts often refer such matters for counselling or mediation. A calm, documented approach there helps whichever way the case goes, including any later settlement.' },
        { title: 'Plan the connected cases together', body: 'A 498A complaint is often accompanied by a DV Act application, a maintenance case and divorce or restitution proceedings. Handling them together avoids contradictory statements in different courts.' },
      ],
      law: [
        { subject: 'Cruelty by husband or relatives', newLaw: 'BNS Sections 85, 86', oldLaw: 'IPC Section 498A' },
        { subject: 'Dowry death', newLaw: 'BNS Section 80', oldLaw: 'IPC Section 304B' },
        { subject: 'Giving, taking or demanding dowry', newLaw: 'Dowry Prohibition Act, Sections 3, 4', oldLaw: 'Unchanged' },
        { subject: 'Protection, residence, monetary relief and custody', newLaw: 'DV Act 2005, Sections 12, 18–22', oldLaw: 'Unchanged' },
        { subject: 'Maintenance for wife, children and parents', newLaw: 'BNSS Section 144', oldLaw: 'CrPC Section 125' },
        { subject: 'Anticipatory bail', newLaw: 'BNSS Section 482', oldLaw: 'CrPC Section 438' },
        { subject: 'Notice of appearance instead of arrest', newLaw: 'BNSS Section 35(3)', oldLaw: 'CrPC Section 41A' },
        { subject: 'Quashing by the High Court, including after settlement', newLaw: 'BNSS Section 528', oldLaw: 'CrPC Section 482' },
      ],
      documents: [
        'FIR copy, or the complaint / counselling notice received',
        'Marriage certificate, or wedding invitation and photos',
        'Bank statements and receipts for gifts, transfers or loans between the families',
        'Chats, emails, call records and any earlier written settlement',
        'Proof of residence and workplace of each named family member',
        'Medical records, if relevant to either side',
        'Aadhaar and address proof of each person who may need bail',
      ],
      processIntro:
        'Criminal cases under BNS 85 are tried by the Magistrate courts at Durg, and anticipatory bail goes to the Sessions Court, Durg. Domestic violence applications are heard by the Magistrate, while maintenance, custody and divorce matters go to the Family Court, Durg. Timelines below are general estimates.',
      stages: [
        { label: 'Complaint and counselling', time: 'Days to weeks', detail: 'Many complaints are first sent for counselling at the Mahila Thana or a family counselling centre before or alongside registration of an FIR.' },
        { label: 'FIR and notice of appearance', time: 'After counselling or directly', detail: 'For offences punishable up to 7 years, police are expected to issue a BNSS 35(3) notice instead of arresting automatically, following the Supreme Court\'s Arnesh Kumar guidelines.' },
        { label: 'Anticipatory bail in Sessions Court, Durg', time: 'Days to weeks', detail: 'Relatives who fear arrest apply; the court looks at each person\'s specific role. Conditions such as joining investigation may be imposed.' },
        { label: 'Charge-sheet and trial in Magistrate court', time: 'Months to years', detail: 'Evidence of both sides is recorded. Mediation may continue in parallel.' },
        { label: 'Settlement or quashing', time: 'Any stage', detail: 'If the parties genuinely settle, the High Court at Bilaspur can quash the proceedings in suitable cases under BNSS 528.' },
      ],
      localNote:
        'Matters from Bhilai police stations such as Supela, Bhilai Nagar, Chhawni, Jamul, Kumhari and the Risali area are generally heard in the courts at the District Court, Durg, while family matters go to the Family Court, Durg.',
      faqs: [
        { q: 'Can all family members be arrested in a 498A case?', a: 'Courts have repeatedly warned against arresting distant relatives on general allegations. Each person\'s role is examined, and anticipatory bail is often granted to relatives against whom there are no specific allegations.' },
        { q: 'Can a 498A case be withdrawn after a settlement?', a: 'Cruelty under BNS 85 cannot simply be withdrawn by the parties, but the High Court can quash proceedings after a genuine settlement in suitable cases.' },
        { q: 'Is a DV Act case the same as 498A?', a: 'No. A DV Act case is mainly for civil relief such as protection, residence, maintenance and compensation, and is heard by the Magistrate. A 498A / BNS 85 case is a criminal prosecution.' },
        { q: 'I am a woman facing cruelty. What can I do?', a: 'In an emergency call 112. You can approach the Mahila Thana or local police, the Sakhi One Stop Centre, or file a DV Act application for protection, residence and maintenance. Keep medical records and messages safely.' },
        { q: 'How long does a 498A case take in Durg?', a: 'Counselling and bail can take days to weeks. A full trial can take a few years. Many matters end earlier through mediation and settlement.' },
        { q: 'Can maintenance be claimed while the criminal case is going on?', a: 'Yes. Maintenance under BNSS 144 or the DV Act and the criminal case are separate proceedings and can run at the same time.' },
        { q: 'The FIR is from a Bhilai thana. Which court will hear it?', a: 'Cases from Bhilai area police stations such as Supela, Bhilai Nagar, Chhawni, Jamul or Kumhari are generally heard in the Magistrate courts at the District Court, Durg, and anticipatory bail is filed in the Sessions Court, Durg.' },
      ],
    },
    hi: {
      title: 'दुर्ग-भिलाई में 498A (अब BNS 85) दहेज, प्रताड़ना या पारिवारिक केस: क्या करें',
      metaTitle: 'दुर्ग, भिलाई में 498A / BNS 85 दहेज या पारिवारिक केस — जमानत, काउंसलिंग, DV एक्ट',
      metaDescription:
        'दुर्ग या भिलाई में क्रूरता या दहेज प्रताड़ना (पुरानी IPC 498A, अब BNS 85) की FIR या शिकायत? परिवार के सदस्यों की अग्रिम जमानत, काउंसलिंग, DV एक्ट, भरण-पोषण और केस रद्द कराना — कदम और दस्तावेज़।',
      answer:
        'पति या उसके रिश्तेदारों द्वारा क्रूरता, जो पहले IPC धारा 498A थी, अब BNS धारा 85 है और "क्रूरता" की परिभाषा धारा 86 में है। यह संज्ञेय और गैर-जमानती अपराध है, इसलिए ऐसी FIR में नामजद रिश्तेदार आमतौर पर सत्र न्यायालय, दुर्ग में अग्रिम जमानत की अर्जी लगाते हैं। अधिकतम सज़ा 3 साल होने के कारण पुलिस से अपेक्षा है कि सीधे गिरफ्तारी के बजाय हाज़िरी का नोटिस दे, और कई शिकायतें पहले काउंसलिंग में जाती हैं।',
      caution: 'अगर आप महिला हैं और अभी हिंसा का सामना कर रही हैं, तो 112 पर कॉल करें। महिला हेल्पलाइन 181 और दुर्ग का सखी वन स्टॉप सेंटर निःशुल्क आश्रय, चिकित्सा, पुलिस और कानूनी मदद देते हैं।',
      steps: [
        { title: 'शिकायत या FIR की कॉपी लें और नामजद लोगों की सूची बनाएं', body: 'थाना (अक्सर महिला थाना या भिलाई / दुर्ग का स्थानीय थाना), अपराध या शिकायत नंबर, धाराएं और परिवार के हर नामजद सदस्य को नोट करें। काउंसलिंग के चरण की शिकायत और दर्ज FIR में फर्क होता है।' },
        { title: 'शिकायतकर्ता से संपर्क या टकराव न करें', body: 'फ़ोन, घर जाना, रिश्तेदारों से संदेश भिजवाना और विवाद पर सोशल मीडिया पोस्ट से बचें। ये अक्सर जमानत के विरोध या दबाव दिखाने के लिए कोर्ट में पेश होते हैं। सारी बात वकीलों या काउंसलिंग केंद्र के माध्यम से करें।' },
        { title: 'अपने सबूत सुरक्षित रखें', body: 'शादी और उपहारों का रिकॉर्ड, बैंक ट्रांसफर, चैट, कॉल लॉग, पुरानी शिकायतें, लिखित समझौते, और यह प्रमाण कि परिवार का हर सदस्य वास्तव में कहां रहता और काम करता है। दूसरे शहर में रहने वाले रिश्तेदारों के लिए निवास का प्रमाण बहुत अहम है।' },
        { title: 'ज़रूरत हो तो अग्रिम जमानत की अर्जी लगाएं', body: 'गिरफ्तारी का डर रखने वाले नामजद रिश्तेदार सत्र न्यायालय, दुर्ग में BNSS 482 के तहत अर्जी लगा सकते हैं। बुज़ुर्ग माता-पिता, विवाहित बहनें और दूर के रिश्तेदार, जिन पर केवल सामान्य आरोप हैं, उनकी स्थिति अक्सर पति से अलग होती है।' },
        { title: 'काउंसलिंग और मध्यस्थता को गंभीरता से लें', body: 'पुलिस, कुटुंब न्यायालय और मजिस्ट्रेट कोर्ट अक्सर ऐसे मामले काउंसलिंग या मध्यस्थता में भेजते हैं। वहां शांत और लिखित रूप से रखा गया पक्ष केस किसी भी दिशा में जाए, काम आता है — बाद के समझौते में भी।' },
        { title: 'जुड़े हुए केसों की योजना साथ बनाएं', body: '498A शिकायत के साथ अक्सर DV एक्ट की अर्जी, भरण-पोषण का केस और तलाक या दांपत्य अधिकारों की बहाली का मामला भी चलता है। इन्हें साथ संभालने से अलग-अलग अदालतों में विरोधाभासी बयानों से बचा जाता है।' },
      ],
      law: [
        { subject: 'पति या रिश्तेदारों द्वारा क्रूरता', newLaw: 'BNS धारा 85, 86', oldLaw: 'IPC धारा 498A' },
        { subject: 'दहेज मृत्यु', newLaw: 'BNS धारा 80', oldLaw: 'IPC धारा 304B' },
        { subject: 'दहेज देना, लेना या मांगना', newLaw: 'दहेज प्रतिषेध अधिनियम, धारा 3, 4', oldLaw: 'अपरिवर्तित' },
        { subject: 'संरक्षण, निवास, आर्थिक राहत और बच्चों की अभिरक्षा', newLaw: 'घरेलू हिंसा अधिनियम 2005, धारा 12, 18–22', oldLaw: 'अपरिवर्तित' },
        { subject: 'पत्नी, बच्चों और माता-पिता का भरण-पोषण', newLaw: 'BNSS धारा 144', oldLaw: 'CrPC धारा 125' },
        { subject: 'अग्रिम जमानत', newLaw: 'BNSS धारा 482', oldLaw: 'CrPC धारा 438' },
        { subject: 'गिरफ्तारी की जगह हाज़िरी का नोटिस', newLaw: 'BNSS धारा 35(3)', oldLaw: 'CrPC धारा 41A' },
        { subject: 'हाईकोर्ट द्वारा केस रद्द करना, समझौते के बाद भी', newLaw: 'BNSS धारा 528', oldLaw: 'CrPC धारा 482' },
      ],
      documents: [
        'FIR की कॉपी, या मिली हुई शिकायत / काउंसलिंग का नोटिस',
        'विवाह प्रमाण पत्र, या शादी का कार्ड और फोटो',
        'उपहार, ट्रांसफर या दोनों परिवारों के बीच उधार से जुड़े बैंक स्टेटमेंट और रसीदें',
        'चैट, ईमेल, कॉल रिकॉर्ड और कोई पुराना लिखित समझौता',
        'हर नामजद सदस्य के निवास और कार्यस्थल का प्रमाण',
        'किसी भी पक्ष के लिए प्रासंगिक हो तो मेडिकल रिकॉर्ड',
        'जमानत की ज़रूरत वाले हर व्यक्ति का आधार और पते का प्रमाण',
      ],
      processIntro:
        'BNS 85 के आपराधिक केस दुर्ग के मजिस्ट्रेट कोर्ट में चलते हैं और अग्रिम जमानत सत्र न्यायालय, दुर्ग में लगती है। घरेलू हिंसा की अर्जी मजिस्ट्रेट सुनते हैं, जबकि भरण-पोषण, बच्चों की अभिरक्षा और तलाक के मामले कुटुंब न्यायालय, दुर्ग में जाते हैं। नीचे का समय सामान्य अनुमान है।',
      stages: [
        { label: 'शिकायत और काउंसलिंग', time: 'कुछ दिन से कुछ सप्ताह', detail: 'कई शिकायतें FIR दर्ज होने से पहले या साथ-साथ महिला थाना या परिवार परामर्श केंद्र में काउंसलिंग के लिए भेजी जाती हैं।' },
        { label: 'FIR और हाज़िरी का नोटिस', time: 'काउंसलिंग के बाद या सीधे', detail: '7 साल तक की सज़ा वाले अपराधों में पुलिस से अपेक्षा है कि सुप्रीम कोर्ट के अर्नेश कुमार दिशानिर्देशों के अनुसार सीधे गिरफ्तारी के बजाय BNSS 35(3) का नोटिस दे।' },
        { label: 'सत्र न्यायालय, दुर्ग में अग्रिम जमानत', time: 'कुछ दिन से कुछ सप्ताह', detail: 'गिरफ्तारी का डर रखने वाले रिश्तेदार अर्जी लगाते हैं; कोर्ट हर व्यक्ति की विशिष्ट भूमिका देखता है। जांच में शामिल होने जैसी शर्तें लग सकती हैं।' },
        { label: 'चार्जशीट और मजिस्ट्रेट कोर्ट में ट्रायल', time: 'कई महीने से कुछ साल', detail: 'दोनों पक्षों के सबूत दर्ज होते हैं। साथ-साथ मध्यस्थता चल सकती है।' },
        { label: 'समझौता या केस रद्द कराना', time: 'किसी भी चरण में', detail: 'पक्षकार वास्तव में समझौता कर लें तो उपयुक्त मामलों में बिलासपुर हाईकोर्ट BNSS 528 के तहत कार्यवाही रद्द कर सकता है।' },
      ],
      localNote:
        'भिलाई के सुपेला, भिलाई नगर, छावनी, जामुल, कुम्हारी और रिसाली क्षेत्र के थानों के मामले आमतौर पर जिला न्यायालय, दुर्ग के न्यायालयों में चलते हैं, और पारिवारिक मामले कुटुंब न्यायालय, दुर्ग में जाते हैं।',
      faqs: [
        { q: 'क्या 498A केस में पूरे परिवार की गिरफ्तारी हो सकती है?', a: 'अदालतें बार-बार चेतावनी दे चुकी हैं कि सामान्य आरोपों पर दूर के रिश्तेदारों को गिरफ्तार न किया जाए। हर व्यक्ति की भूमिका देखी जाती है, और जिन रिश्तेदारों पर विशिष्ट आरोप नहीं हैं उन्हें अक्सर अग्रिम जमानत मिल जाती है।' },
        { q: 'क्या समझौते के बाद 498A केस वापस हो सकता है?', a: 'BNS 85 की क्रूरता का केस पक्षकार खुद वापस नहीं ले सकते, पर वास्तविक समझौते के बाद उपयुक्त मामलों में हाईकोर्ट कार्यवाही रद्द कर सकता है।' },
        { q: 'क्या DV एक्ट का केस और 498A एक ही है?', a: 'नहीं। DV एक्ट का केस मुख्य रूप से संरक्षण, निवास, भरण-पोषण और मुआवज़े जैसी सिविल राहत के लिए होता है और मजिस्ट्रेट सुनते हैं। 498A / BNS 85 आपराधिक मुकदमा है।' },
        { q: 'मैं महिला हूं और क्रूरता झेल रही हूं, क्या करूं?', a: 'आपात स्थिति में 112 पर कॉल करें। आप महिला थाना या स्थानीय पुलिस, सखी वन स्टॉप सेंटर से संपर्क कर सकती हैं, या संरक्षण, निवास और भरण-पोषण के लिए DV एक्ट की अर्जी दे सकती हैं। मेडिकल रिकॉर्ड और मैसेज सुरक्षित रखें।' },
        { q: 'दुर्ग में 498A केस में कितना समय लगता है?', a: 'काउंसलिंग और जमानत में कुछ दिन से कुछ सप्ताह लग सकते हैं। पूरा ट्रायल कुछ साल ले सकता है। कई मामले मध्यस्थता और समझौते से पहले ही खत्म हो जाते हैं।' },
        { q: 'क्या आपराधिक केस चलते हुए भरण-पोषण मांगा जा सकता है?', a: 'हां। BNSS 144 या DV एक्ट के तहत भरण-पोषण और आपराधिक केस अलग-अलग कार्यवाही हैं और साथ-साथ चल सकती हैं।' },
        { q: 'FIR भिलाई के थाने की है, केस किस कोर्ट में चलेगा?', a: 'सुपेला, भिलाई नगर, छावनी, जामुल या कुम्हारी जैसे भिलाई क्षेत्र के थानों के केस आमतौर पर जिला न्यायालय, दुर्ग के मजिस्ट्रेट कोर्ट में चलते हैं, और अग्रिम जमानत सत्र न्यायालय, दुर्ग में लगती है।' },
      ],
    },
  },
}

export default situation
