import type { Situation } from '../types'
import { metaBySlug } from '../meta'

const situation: Situation = {
  ...metaBySlug['bail-after-fir-durg'],
  updated: '2026-12-19',
  keywords: [
    'Supela Bhilai police station case', 'Bhilai lawyer District Court Durg',
    'bail after arrest Durg', 'FIR ke baad kya kare', 'giraftari ke baad jamanat', 'गिरफ्तारी के बाद जमानत',
    'bail lawyer Bhilai', 'CJM court Durg bail', 'BNSS 480 bail', 'remand Durg', 'Central Jail Durg bail',
  ],
  content: {
    en: {
      title: 'Brother or family member arrested? Bail after FIR in Durg — the first 24 hours',
      metaTitle: 'Family Member Arrested in Durg/Bhilai? Bail After FIR — First 24 Hours',
      metaDescription:
        'Someone in your family was arrested in Durg or Bhilai. Police must produce them before a magistrate within 24 hours. Step-by-step: arrest memo, bailable vs non-bailable, surety, remand and bail in Durg courts.',
      answer:
        'After an arrest, the police must produce the person before a magistrate within 24 hours (BNSS Section 58), and must tell a relative or friend about the arrest. If the offence is bailable, bail is a right and can be given at the police station itself; if it is non-bailable, a bail application is moved before the Magistrate (JMFC/CJM) or the Sessions Court in Durg, depending on the offence.',
      caution: 'Never pay anyone who promises a "setting" with police or court. Bail is granted only by a written court or police order.',
      steps: [
        { title: 'Find out where they are and why', body: 'Ask which police station is holding them, the crime (FIR) number and the sections. Police must prepare an arrest memo and inform a family member (BNSS 47–48). Write the details down with the date and time of arrest.' },
        { title: 'Check: bailable or non-bailable?', body: 'For a bailable offence, the person can be released from the police station on signing a bail bond, with or without a surety (BNSS 478). For a non-bailable offence, bail must come from the court.' },
        { title: 'Arrange a surety and documents', body: 'Keep ready a local adult relative or friend who can stand surety, with their Aadhaar and address proof, plus property papers or a salary slip if the court asks for a solvent surety. Bring the arrested person\'s Aadhaar too.' },
        { title: 'Be at court when they are produced', body: 'At the first production (usually at the District Court Durg, or before the duty magistrate on holidays), the advocate can oppose police custody remand and move the bail application at the earliest stage.' },
        { title: 'Use their rights during custody', body: 'They can meet an advocate during interrogation (BNSS 38) and can ask for a medical examination (BNSS 53), which matters if there is any injury or illness. Take regular medicines to the police station with a written note.' },
        { title: 'If money is a problem, ask for legal aid', body: 'The District Legal Services Authority (DLSA), Durg, provides a free remand advocate. Ask at the court or call 15100. No one should stay in jail only because they cannot pay a lawyer.' },
      ],
      law: [
        { subject: 'Production before Magistrate within 24 hours', newLaw: 'BNSS Section 58 (and Article 22(2), Constitution)', oldLaw: 'CrPC Section 57' },
        { subject: 'Grounds of arrest and right to bail to be told', newLaw: 'BNSS Section 47', oldLaw: 'CrPC Section 50' },
        { subject: 'Police must inform a relative or friend', newLaw: 'BNSS Section 48', oldLaw: 'CrPC Section 50A' },
        { subject: 'Right to meet an advocate during interrogation', newLaw: 'BNSS Section 38', oldLaw: 'CrPC Section 41D' },
        { subject: 'Medical examination of the arrested person', newLaw: 'BNSS Section 53', oldLaw: 'CrPC Section 54' },
        { subject: 'Bail in bailable offences', newLaw: 'BNSS Section 478', oldLaw: 'CrPC Section 436' },
        { subject: 'Bail in non-bailable offences (Magistrate)', newLaw: 'BNSS Section 480', oldLaw: 'CrPC Section 437' },
        { subject: 'Bail by Sessions Court / High Court', newLaw: 'BNSS Section 483', oldLaw: 'CrPC Section 439' },
        { subject: 'Remand and default bail (60/90 days)', newLaw: 'BNSS Section 187', oldLaw: 'CrPC Section 167' },
      ],
      documents: [
        'FIR copy or at least the FIR number, police station and sections',
        'Arrest memo / intimation of arrest, if given to the family',
        'Aadhaar card and address proof of the arrested person',
        'Surety\'s Aadhaar, address proof and two photographs',
        'Surety\'s property document (khasra/B-1, registry) or salary slip, if asked',
        'Proof of permanent residence in Durg/Bhilai (rent agreement, electricity bill)',
        'Medical prescriptions, if the person has any illness',
        'Any documents showing the dispute is civil or false (agreements, chats, receipts)',
      ],
      processIntro:
        'Which court hears the bail depends on the offence. Magistrate-triable offences go to the JMFC or CJM court at Durg; serious offences triable by the Sessions Court go to the Sessions Court, Durg. Timelines below are typical and depend on the case diary reaching the court.',
      stages: [
        { label: 'Arrest and police station', time: '0–24 hours', detail: 'Arrest memo, information to family, and release on bond if the offence is bailable.' },
        { label: 'Production before Magistrate, Durg', time: 'Within 24 hours', detail: 'The magistrate decides on remand — police custody (up to 15 days in total under BNSS 187) or judicial custody at Central Jail Durg. The bail application can be moved here.' },
        { label: 'Bail hearing before Magistrate', time: 'Same day to a few days', detail: 'For magistrate-triable offences, the court calls the case diary and decides bail. Conditions and surety amount are fixed in the order.' },
        { label: 'Sessions Court, Durg (BNSS 483)', time: 'Usually 1–2 weeks', detail: 'If the magistrate refuses, or the offence is triable only by the Sessions Court, bail is moved here.' },
        { label: 'Chhattisgarh High Court, Bilaspur', time: 'Weeks', detail: 'If the Sessions Court refuses, a bail application can be filed in the High Court.' },
        { label: 'Release from jail', time: 'Same or next working day after order', detail: 'Surety and bond are verified by the court and the release order is sent to the jail.' },
      ],
      localNote:
        'If the charge-sheet is not filed within 60 days (or 90 days for offences punishable with death, life or 10+ years), the accused gets a right to "default bail" under BNSS 187, provided it is applied for in time.',
      faqs: [
        { q: 'How soon can someone get bail after arrest in Durg?', a: 'In a bailable offence, often the same day from the police station. In a non-bailable offence, it depends on the court and the case diary — sometimes the same day, often a few days, and longer in serious cases.' },
        { q: 'The arrest happened on a Sunday or holiday. What now?', a: 'The person must still be produced within 24 hours, before the duty or holiday magistrate. A bail application can be moved there or on the next working day.' },
        { q: 'Who can be a surety for bail in Durg court?', a: 'Usually an adult relative or local person with a fixed address in the district, ID proof and, when the court requires, proof of property or regular income. The surety must understand they are responsible for the accused attending court.' },
        { q: 'Do we have to pay the bail amount in cash?', a: 'Generally no. Bail is usually a bond — a written promise to pay the fixed amount if the conditions are broken. Cash security is required only if the court specifically orders it.' },
        { q: 'Police are holding him but say he is "not arrested". Is that allowed?', a: 'No. Detention beyond questioning must be recorded as an arrest with an arrest memo, and production within 24 hours is compulsory. Illegal detention can be challenged, including by a habeas corpus petition before the High Court.' },
        { q: 'Can bail be granted in serious offences?', a: 'Bail in serious offences is at the court\'s discretion and depends on the facts, the evidence, the person\'s record and the risk of tampering. Default bail is also available if investigation is not completed in time.' },
        { q: 'The arrest was made by a Bhilai police station. Which court will hear bail?', a: 'A person arrested by Bhilai area police stations such as Supela, Bhilai Nagar, Chhawni, Jamul, Kumhari or in the Risali area is produced before the Magistrate courts at the District Court, Durg, where the first bail application is usually made.' },
      ],
    },
    hi: {
      title: 'भाई या परिवार का कोई सदस्य गिरफ्तार? दुर्ग में FIR के बाद जमानत — पहले 24 घंटे',
      metaTitle: 'दुर्ग-भिलाई में परिजन गिरफ्तार? FIR के बाद जमानत — पहले 24 घंटे में क्या करें',
      metaDescription:
        'दुर्ग या भिलाई में परिवार के किसी सदस्य की गिरफ्तारी हुई है? पुलिस को 24 घंटे में मजिस्ट्रेट के सामने पेश करना होता है। अरेस्ट मेमो, जमानती-गैर जमानती, ज़मानतदार, रिमांड और दुर्ग कोर्ट में जमानत की पूरी प्रक्रिया।',
      answer:
        'गिरफ्तारी के बाद पुलिस को व्यक्ति को 24 घंटे के अंदर मजिस्ट्रेट के सामने पेश करना होता है (BNSS धारा 58) और किसी रिश्तेदार या मित्र को गिरफ्तारी की सूचना देनी होती है। अपराध जमानती है तो जमानत अधिकार है और थाने से ही मिल सकती है; गैर-जमानती है तो अपराध के अनुसार दुर्ग में मजिस्ट्रेट (JMFC/CJM) या सत्र न्यायालय में जमानत अर्जी लगती है।',
      caution: 'पुलिस या कोर्ट में "सेटिंग" का वादा करने वाले किसी व्यक्ति को पैसे न दें। जमानत केवल कोर्ट या पुलिस के लिखित आदेश से मिलती है।',
      steps: [
        { title: 'पता करें कहां रखा है और किस आरोप में', body: 'कौन सा थाना, FIR (अपराध) क्रमांक और धाराएं पूछें। पुलिस को अरेस्ट मेमो बनाना और परिवार को सूचना देना ज़रूरी है (BNSS 47–48)। गिरफ्तारी की तारीख और समय के साथ सब लिख लें।' },
        { title: 'देखें: जमानती है या गैर-जमानती?', body: 'जमानती अपराध में बेल बॉन्ड भरकर, ज़मानतदार के साथ या बिना, थाने से ही रिहाई हो सकती है (BNSS 478)। गैर-जमानती अपराध में जमानत कोर्ट से ही मिलती है।' },
        { title: 'ज़मानतदार और कागज़ तैयार रखें', body: 'एक स्थानीय वयस्क रिश्तेदार या मित्र को ज़मानतदार के रूप में तैयार रखें, उनके आधार और पते के प्रमाण के साथ; कोर्ट सक्षम ज़मानतदार मांगे तो प्रॉपर्टी के कागज़ या सैलरी स्लिप भी। गिरफ्तार व्यक्ति का आधार भी साथ रखें।' },
        { title: 'पेशी के समय कोर्ट में रहें', body: 'पहली पेशी (आमतौर पर जिला न्यायालय दुर्ग में, या छुट्टी के दिन ड्यूटी मजिस्ट्रेट के सामने) पर वकील पुलिस रिमांड का विरोध कर सकते हैं और सबसे पहले चरण में ही जमानत अर्जी लगा सकते हैं।' },
        { title: 'हिरासत में उनके अधिकारों का उपयोग करें', body: 'पूछताछ के दौरान वे वकील से मिल सकते हैं (BNSS 38) और मेडिकल जांच मांग सकते हैं (BNSS 53) — चोट या बीमारी हो तो यह ज़रूरी है। नियमित दवाइयां लिखित नोट के साथ थाने पहुंचाएं।' },
        { title: 'पैसों की दिक्कत हो तो निःशुल्क सहायता लें', body: 'जिला विधिक सेवा प्राधिकरण (DLSA), दुर्ग निःशुल्क रिमांड वकील देता है। कोर्ट में पूछें या 15100 पर कॉल करें। केवल वकील का खर्च न उठा पाने के कारण किसी को जेल में नहीं रहना चाहिए।' },
      ],
      law: [
        { subject: '24 घंटे में मजिस्ट्रेट के सामने पेशी', newLaw: 'BNSS धारा 58 (और संविधान अनुच्छेद 22(2))', oldLaw: 'CrPC धारा 57' },
        { subject: 'गिरफ्तारी का कारण और जमानत का अधिकार बताना', newLaw: 'BNSS धारा 47', oldLaw: 'CrPC धारा 50' },
        { subject: 'रिश्तेदार या मित्र को सूचना देना', newLaw: 'BNSS धारा 48', oldLaw: 'CrPC धारा 50A' },
        { subject: 'पूछताछ के दौरान वकील से मिलने का अधिकार', newLaw: 'BNSS धारा 38', oldLaw: 'CrPC धारा 41D' },
        { subject: 'गिरफ्तार व्यक्ति की मेडिकल जांच', newLaw: 'BNSS धारा 53', oldLaw: 'CrPC धारा 54' },
        { subject: 'जमानती अपराधों में जमानत', newLaw: 'BNSS धारा 478', oldLaw: 'CrPC धारा 436' },
        { subject: 'गैर-जमानती अपराधों में जमानत (मजिस्ट्रेट)', newLaw: 'BNSS धारा 480', oldLaw: 'CrPC धारा 437' },
        { subject: 'सत्र न्यायालय / हाईकोर्ट द्वारा जमानत', newLaw: 'BNSS धारा 483', oldLaw: 'CrPC धारा 439' },
        { subject: 'रिमांड और डिफ़ॉल्ट जमानत (60/90 दिन)', newLaw: 'BNSS धारा 187', oldLaw: 'CrPC धारा 167' },
      ],
      documents: [
        'FIR की कॉपी या कम से कम FIR नंबर, थाना और धाराएं',
        'परिवार को दिया गया अरेस्ट मेमो / गिरफ्तारी की सूचना',
        'गिरफ्तार व्यक्ति का आधार कार्ड और पते का प्रमाण',
        'ज़मानतदार का आधार, पते का प्रमाण और दो फोटो',
        'मांगे जाने पर ज़मानतदार के प्रॉपर्टी कागज़ (खसरा/B-1, रजिस्ट्री) या सैलरी स्लिप',
        'दुर्ग/भिलाई में स्थायी निवास का प्रमाण (किरायानामा, बिजली बिल)',
        'कोई बीमारी हो तो डॉक्टर की पर्ची',
        'विवाद सिविल या झूठा होने के कागज़ (एग्रीमेंट, चैट, रसीदें)',
      ],
      processIntro:
        'जमानत कौन सी कोर्ट सुनेगी, यह अपराध पर निर्भर है। मजिस्ट्रेट द्वारा विचारणीय अपराध दुर्ग की JMFC या CJM कोर्ट में जाते हैं; सत्र न्यायालय द्वारा विचारणीय गंभीर अपराध सत्र न्यायालय, दुर्ग में। नीचे दिया समय सामान्य अनुमान है और केस डायरी कोर्ट पहुंचने पर निर्भर करता है।',
      stages: [
        { label: 'गिरफ्तारी और थाना', time: '0–24 घंटे', detail: 'अरेस्ट मेमो, परिवार को सूचना, और अपराध जमानती हो तो बॉन्ड पर रिहाई।' },
        { label: 'मजिस्ट्रेट, दुर्ग के सामने पेशी', time: '24 घंटे के अंदर', detail: 'मजिस्ट्रेट रिमांड तय करते हैं — पुलिस हिरासत (BNSS 187 के तहत कुल 15 दिन तक) या केंद्रीय जेल दुर्ग में न्यायिक हिरासत। जमानत अर्जी यहीं लग सकती है।' },
        { label: 'मजिस्ट्रेट के सामने जमानत सुनवाई', time: 'उसी दिन से कुछ दिन', detail: 'मजिस्ट्रेट द्वारा विचारणीय अपराधों में कोर्ट केस डायरी मंगाकर जमानत तय करता है। शर्तें और ज़मानत राशि आदेश में तय होती है।' },
        { label: 'सत्र न्यायालय, दुर्ग (BNSS 483)', time: 'आमतौर पर 1–2 सप्ताह', detail: 'मजिस्ट्रेट मना करें, या अपराध केवल सत्र न्यायालय द्वारा विचारणीय हो, तो जमानत यहां लगती है।' },
        { label: 'छत्तीसगढ़ हाईकोर्ट, बिलासपुर', time: 'कुछ सप्ताह', detail: 'सत्र न्यायालय मना करे तो हाईकोर्ट में जमानत अर्जी लग सकती है।' },
        { label: 'जेल से रिहाई', time: 'आदेश के उसी या अगले कार्य-दिवस', detail: 'कोर्ट ज़मानतदार और बॉन्ड का सत्यापन करता है और रिहाई आदेश जेल भेजा जाता है।' },
      ],
      localNote:
        'अगर 60 दिन में (मृत्युदंड, आजीवन या 10+ वर्ष की सज़ा वाले अपराधों में 90 दिन में) चार्जशीट दाखिल नहीं होती, तो आरोपी को BNSS 187 के तहत "डिफ़ॉल्ट जमानत" का अधिकार मिलता है, बशर्ते समय पर अर्जी लगाई जाए।',
      faqs: [
        { q: 'दुर्ग में गिरफ्तारी के बाद कितनी जल्दी जमानत मिल सकती है?', a: 'जमानती अपराध में अक्सर उसी दिन थाने से। गैर-जमानती अपराध में यह कोर्ट और केस डायरी पर निर्भर है — कभी उसी दिन, अक्सर कुछ दिनों में, और गंभीर मामलों में अधिक समय।' },
        { q: 'गिरफ्तारी रविवार या छुट्टी के दिन हुई है, अब क्या?', a: 'फिर भी 24 घंटे के अंदर ड्यूटी या अवकाश मजिस्ट्रेट के सामने पेशी ज़रूरी है। जमानत अर्जी वहीं या अगले कार्य-दिवस पर लगाई जा सकती है।' },
        { q: 'दुर्ग कोर्ट में ज़मानतदार कौन बन सकता है?', a: 'आमतौर पर जिले में स्थायी पते वाला वयस्क रिश्तेदार या स्थानीय व्यक्ति, जिसके पास ID प्रमाण हो और कोर्ट मांगे तो प्रॉपर्टी या नियमित आय का प्रमाण। ज़मानतदार को समझना चाहिए कि आरोपी की कोर्ट में हाज़िरी की ज़िम्मेदारी उसकी है।' },
        { q: 'क्या जमानत की राशि नकद जमा करनी होती है?', a: 'सामान्यतः नहीं। जमानत आमतौर पर एक बॉन्ड होता है — शर्तें टूटने पर तय राशि चुकाने का लिखित वचन। नकद जमा तभी करनी होती है जब कोर्ट विशेष रूप से आदेश दे।' },
        { q: 'पुलिस उसे रखे हुए है पर कहती है "गिरफ्तार नहीं किया"। क्या यह सही है?', a: 'नहीं। पूछताछ से आगे रोकना गिरफ्तारी के रूप में अरेस्ट मेमो के साथ दर्ज होना चाहिए और 24 घंटे में पेशी अनिवार्य है। अवैध हिरासत को चुनौती दी जा सकती है, हाईकोर्ट में बंदी प्रत्यक्षीकरण (हेबियस कॉर्पस) याचिका द्वारा भी।' },
        { q: 'क्या गंभीर अपराधों में जमानत मिल सकती है?', a: 'गंभीर अपराधों में जमानत कोर्ट के विवेक पर है और तथ्य, सबूत, व्यक्ति के रिकॉर्ड और छेड़छाड़ के खतरे पर निर्भर करती है। समय पर जांच पूरी न हो तो डिफ़ॉल्ट जमानत भी मिलती है।' },
        { q: 'गिरफ्तारी भिलाई के थाने ने की है, जमानत किस कोर्ट में लगेगी?', a: 'सुपेला, भिलाई नगर, छावनी, जामुल, कुम्हारी या रिसाली क्षेत्र के थानों द्वारा गिरफ्तार व्यक्ति को जिला न्यायालय, दुर्ग के मजिस्ट्रेट कोर्ट में पेश किया जाता है, जहां आमतौर पर पहली जमानत अर्जी लगती है।' },
      ],
    },
  },
}

export default situation
