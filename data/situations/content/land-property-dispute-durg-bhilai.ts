import type { Situation } from '../types'
import { metaBySlug } from '../meta'

const situation: Situation = {
  ...metaBySlug['land-property-dispute-durg-bhilai'],
  updated: '2026-12-19',
  keywords: [
    'namantaran Durg', 'नामांतरण दुर्ग', 'land dispute lawyer Bhilai', 'batwara case tehsil Durg', 'zameen vivad Durg',
    'B-1 khasra Bhuiyan Durg', 'seemankan demarcation Durg', 'property partition suit Durg court', 'जमीन विवाद भिलाई',
  ],
  content: {
    en: {
      title: 'Land, mutation (namantaran) and partition (batwara) disputes in Durg-Bhilai: what to do',
      metaTitle: 'Land, Namantaran & Batwara Disputes in Durg, Bhilai — Tehsil, SDO and Civil Court',
      metaDescription:
        'Mutation rejected or done behind your back, partition dispute, or someone occupying your land in Durg or Bhilai? How tehsil, SDO and civil court cases work under the Chhattisgarh Land Revenue Code, with documents and time limits.',
      answer:
        'In Durg district, mutation (namantaran), partition (batwara) and demarcation (seemankan) of agricultural land are decided by the Tehsildar under the Chhattisgarh Land Revenue Code, 1959, with appeal to the SDO (Revenue). Disputes about who actually owns the land go to the civil court, because a mutation entry records possession and revenue liability but does not by itself make anyone the owner.',
      caution: 'Time limits in land matters are short and strictly applied. File objections during the proclamation (ishtehar) and appeals within the limitation period; an entry left unchallenged is much harder to undo later.',
      steps: [
        { title: 'Get the current land records', body: 'Download B-1, khasra (P-II) and naksha for the khasra number from the Bhuiyan portal, then take certified copies from the tehsil office for use in any case. Check the owner names, area and any loan or court entries.' },
        { title: 'Trace the registry chain', body: 'Collect sale deeds, gift deeds, wills and family partition papers. Check at the Sub-Registrar office, Durg whether any other transfer of the same khasra has been registered, and get certified copies.' },
        { title: 'Object on time to any proclamation', body: 'When a mutation or partition application is filed, the tehsil invites objections through a proclamation. File a written objection before the Tehsildar with documents within the time given.' },
        { title: 'Preserve proof of possession', body: 'Crop and girdawari records, electricity or water bills, property tax receipts, dated photos, and names of neighbours who can confirm possession. Possession evidence decides many disputes.' },
        { title: 'If someone occupies or fences your land, act quickly', body: 'You can approach the Tehsildar for restoration of possession, file a civil suit with an application for temporary injunction, and in clear cases report criminal trespass to the police. A suit under Section 6 of the Specific Relief Act must be filed within 6 months of dispossession.' },
        { title: 'Choose the right forum', body: 'Record corrections, mutation, partition of agricultural holdings and demarcation go to the revenue courts. Questions of title, validity of a deed, a will or a share in inherited property go to the civil court at Durg. Filing in the wrong forum wastes months.' },
      ],
      law: [
        { subject: 'Mutation (namantaran) of land records', newLaw: 'CG Land Revenue Code, Section 110', oldLaw: 'Unchanged' },
        { subject: 'Partition of agricultural holding (batwara)', newLaw: 'CG Land Revenue Code, Section 178', oldLaw: 'Unchanged' },
        { subject: 'Demarcation of boundaries (seemankan)', newLaw: 'CG Land Revenue Code, Section 129', oldLaw: 'Unchanged' },
        { subject: 'Appeal against revenue orders', newLaw: 'CG Land Revenue Code, Section 44', oldLaw: 'Unchanged' },
        { subject: 'Restoring a bhumiswami wrongly dispossessed', newLaw: 'CG Land Revenue Code, Section 250', oldLaw: 'Unchanged' },
        { subject: 'Recovery of possession within 6 months', newLaw: 'Specific Relief Act, Section 6', oldLaw: 'Unchanged' },
        { subject: 'Daughters\' equal coparcenary share', newLaw: 'Hindu Succession Act, Section 6 (as amended in 2005)', oldLaw: 'Unchanged' },
        { subject: 'Criminal trespass', newLaw: 'BNS Section 329', oldLaw: 'IPC Sections 441, 447' },
        { subject: 'Forgery of documents and using forged documents', newLaw: 'BNS Sections 336, 338, 340', oldLaw: 'IPC Sections 465, 467, 471' },
      ],
      documents: [
        'B-1, khasra (P-II) and naksha, certified copies',
        'Registry, sale deed, gift deed, will or family partition papers',
        'Earlier mutation orders and tehsil or SDO case papers',
        'Proof of possession: bills, tax receipts, crop records, dated photos',
        'Family tree (vanshavali) and death certificates in inheritance and partition matters',
        'Diversion order, building permission or Nagar Nigam tax records for urban plots',
        'Aadhaar and address proof of the applicant',
      ],
      processIntro:
        'Revenue matters run in the tehsil and SDO (Revenue) courts of Durg district, including the tehsils of Durg, Bhilai-3, Patan and Dhamdha. Title, injunction and partition suits run in the civil courts at the District Court, Durg. Timelines below are general estimates.',
      stages: [
        { label: 'Application or objection before the Tehsildar', time: 'Weeks to months', detail: 'Notice to parties, proclamation, the patwari\'s report and spot inspection, then the order.' },
        { label: 'Appeal to the SDO (Revenue)', time: 'Within the limitation period', detail: 'Against the Tehsildar\'s order. Further appeal or revision lies to higher revenue authorities.' },
        { label: 'Civil suit for title, partition or injunction', time: 'Months to years', detail: 'Filed in the civil court at Durg when ownership or share is disputed. A temporary injunction can be sought at the start to stop sale or construction.' },
        { label: 'Criminal complaint where there is fraud or trespass', time: 'Alongside', detail: 'Forged documents or forcible occupation can be reported to the police or by complaint to the Magistrate.' },
        { label: 'Implementation in records', time: 'After the final order', detail: 'The decree or revenue order is entered in B-1 and khasra through the tehsil.' },
      ],
      localNote:
        'In urban areas of Bhilai, Risali, Bhilai-Charoda and Durg, a separate name transfer is done in the Municipal Corporation\'s property tax records. Land and houses inside the Bhilai Steel Plant township are governed by the plant\'s own lease terms, which work differently from revenue land.',
      faqs: [
        { q: 'Does namantaran make me the owner of the land?', a: 'No. Mutation updates the revenue record. Ownership comes from a valid registered document, inheritance or a court decree. That is why title disputes go to the civil court.' },
        { q: 'My mutation was done without my knowledge. What can I do?', a: 'You can appeal to the SDO (Revenue) and, where the transfer itself is disputed, file a civil suit. Act quickly, because appeals have short time limits.' },
        { q: 'A relative is refusing partition. Where do I go?', a: 'Partition of agricultural holdings recorded in revenue records can be sought before the Tehsildar. If the share itself is disputed, the civil court decides it.' },
        { q: 'Do daughters get an equal share in ancestral property?', a: 'Under the 2005 amendment to the Hindu Succession Act, as interpreted by the Supreme Court, daughters are coparceners by birth with the same rights as sons in ancestral property. Facts such as earlier partitions still matter.' },
        { q: 'Someone has been occupying my land for years. Have I lost it?', a: 'Not automatically. A claim of ownership by adverse possession needs open, continuous and hostile possession for 12 years, which the occupier must prove. Take advice early, because delay helps the occupier.' },
        { q: 'How long does a namantaran case take in Durg?', a: 'An undisputed mutation can be done in weeks. A contested mutation or partition can take months, and a civil suit can take a few years. Complete documents shorten the time.' },
        { q: 'My land is in Bhilai, Jamul or Kumhari. Where is the case filed?', a: 'Revenue cases go to the tehsil that covers the village or ward, such as Bhilai-3 or Durg. Civil suits for land anywhere in Durg district, including Bhilai, Risali, Jamul and Kumhari, are filed in the civil courts at the District Court, Durg.' },
      ],
    },
    hi: {
      title: 'दुर्ग-भिलाई में जमीन, नामांतरण और बंटवारा विवाद: क्या करें',
      metaTitle: 'दुर्ग, भिलाई में जमीन, नामांतरण और बंटवारा विवाद — तहसील, SDO और सिविल कोर्ट',
      metaDescription:
        'दुर्ग या भिलाई में नामांतरण खारिज हुआ या आपकी जानकारी के बिना हो गया, बंटवारे का विवाद, या किसी ने जमीन पर कब्ज़ा किया? छत्तीसगढ़ भू-राजस्व संहिता के तहत तहसील, SDO और सिविल कोर्ट के केस, दस्तावेज़ और समय सीमा।',
      answer:
        'दुर्ग जिले में कृषि भूमि का नामांतरण, बंटवारा और सीमांकन छत्तीसगढ़ भू-राजस्व संहिता, 1959 के तहत तहसीलदार तय करते हैं, और अपील SDO (राजस्व) के पास होती है। जमीन का असली मालिक कौन है, यह विवाद सिविल कोर्ट में जाता है, क्योंकि नामांतरण की प्रविष्टि केवल कब्ज़ा और लगान की ज़िम्मेदारी दर्ज करती है, उससे कोई मालिक नहीं बन जाता।',
      caution: 'जमीन के मामलों में समय सीमा छोटी होती है और सख्ती से लागू होती है। इश्तहार के दौरान आपत्ति और समय सीमा के अंदर अपील दाखिल करें; बिना चुनौती छोड़ी गई प्रविष्टि बाद में बदलवाना बहुत मुश्किल होता है।',
      steps: [
        { title: 'जमीन के ताज़ा रिकॉर्ड निकालें', body: 'भुइयां पोर्टल से खसरा नंबर का B-1, खसरा (P-II) और नक्शा डाउनलोड करें, फिर किसी भी केस के लिए तहसील कार्यालय से सत्यापित प्रतियां लें। मालिकों के नाम, रकबा और कोई कर्ज़ या कोर्ट की प्रविष्टि जांचें।' },
        { title: 'रजिस्ट्री की पूरी कड़ी जांचें', body: 'बिक्री विलेख, दान पत्र, वसीयत और पारिवारिक बंटवारे के कागज़ इकट्ठा करें। उप-पंजीयक कार्यालय, दुर्ग में जांचें कि उसी खसरे की कोई और रजिस्ट्री तो नहीं हुई, और सत्यापित प्रतियां लें।' },
        { title: 'इश्तहार पर समय से आपत्ति दें', body: 'नामांतरण या बंटवारे की अर्जी लगने पर तहसील इश्तहार से आपत्तियां मंगाती है। दी गई समय सीमा में दस्तावेज़ों के साथ तहसीलदार के सामने लिखित आपत्ति दाखिल करें।' },
        { title: 'कब्ज़े के सबूत सुरक्षित रखें', body: 'फसल और गिरदावरी रिकॉर्ड, बिजली या पानी के बिल, संपत्ति कर की रसीदें, तारीख वाली फोटो, और उन पड़ोसियों के नाम जो कब्ज़े की पुष्टि कर सकें। कई विवाद कब्ज़े के सबूत से ही तय होते हैं।' },
        { title: 'कोई कब्ज़ा या बाड़ लगाए तो तुरंत कदम उठाएं', body: 'आप कब्ज़ा वापस दिलाने के लिए तहसीलदार के पास जा सकते हैं, अस्थायी निषेधाज्ञा की अर्जी के साथ सिविल केस लगा सकते हैं, और स्पष्ट मामलों में आपराधिक अतिचार की रिपोर्ट पुलिस को कर सकते हैं। विशिष्ट अनुतोष अधिनियम की धारा 6 का केस बेदखली के 6 महीने के अंदर लगाना होता है।' },
        { title: 'सही फोरम चुनें', body: 'रिकॉर्ड सुधार, नामांतरण, कृषि भूमि का बंटवारा और सीमांकन राजस्व न्यायालय में जाते हैं। मालिकाना हक, विलेख या वसीयत की वैधता और पैतृक संपत्ति में हिस्से के सवाल दुर्ग के सिविल कोर्ट में जाते हैं। गलत फोरम में केस लगाने से महीनों बर्बाद होते हैं।' },
      ],
      law: [
        { subject: 'भू-अभिलेख में नामांतरण', newLaw: 'छ.ग. भू-राजस्व संहिता, धारा 110', oldLaw: 'अपरिवर्तित' },
        { subject: 'कृषि भूमि का बंटवारा', newLaw: 'छ.ग. भू-राजस्व संहिता, धारा 178', oldLaw: 'अपरिवर्तित' },
        { subject: 'सीमांकन', newLaw: 'छ.ग. भू-राजस्व संहिता, धारा 129', oldLaw: 'अपरिवर्तित' },
        { subject: 'राजस्व आदेशों के खिलाफ अपील', newLaw: 'छ.ग. भू-राजस्व संहिता, धारा 44', oldLaw: 'अपरिवर्तित' },
        { subject: 'गलत तरीके से बेदखल भूमिस्वामी को कब्ज़ा वापस', newLaw: 'छ.ग. भू-राजस्व संहिता, धारा 250', oldLaw: 'अपरिवर्तित' },
        { subject: '6 महीने के अंदर कब्ज़ा वापसी का केस', newLaw: 'विशिष्ट अनुतोष अधिनियम, धारा 6', oldLaw: 'अपरिवर्तित' },
        { subject: 'बेटियों का बराबर सहदायिक हिस्सा', newLaw: 'हिंदू उत्तराधिकार अधिनियम, धारा 6 (2005 संशोधन)', oldLaw: 'अपरिवर्तित' },
        { subject: 'आपराधिक अतिचार', newLaw: 'BNS धारा 329', oldLaw: 'IPC धारा 441, 447' },
        { subject: 'दस्तावेज़ों की कूटरचना और कूटरचित दस्तावेज़ का उपयोग', newLaw: 'BNS धारा 336, 338, 340', oldLaw: 'IPC धारा 465, 467, 471' },
      ],
      documents: [
        'B-1, खसरा (P-II) और नक्शे की सत्यापित प्रतियां',
        'रजिस्ट्री, बिक्री विलेख, दान पत्र, वसीयत या पारिवारिक बंटवारे के कागज़',
        'पहले के नामांतरण आदेश और तहसील या SDO केस के कागज़',
        'कब्ज़े का सबूत: बिल, कर रसीदें, फसल रिकॉर्ड, तारीख वाली फोटो',
        'उत्तराधिकार और बंटवारे के मामलों में वंशावली और मृत्यु प्रमाण पत्र',
        'शहरी प्लॉट के लिए डायवर्सन आदेश, भवन अनुज्ञा या नगर निगम कर रिकॉर्ड',
        'आवेदक का आधार और पते का प्रमाण',
      ],
      processIntro:
        'राजस्व मामले दुर्ग जिले के तहसील और SDO (राजस्व) न्यायालयों में चलते हैं, जिनमें दुर्ग, भिलाई-3, पाटन और धमधा तहसील शामिल हैं। मालिकाना हक, निषेधाज्ञा और बंटवारे के सिविल केस जिला न्यायालय, दुर्ग के सिविल न्यायालयों में चलते हैं। नीचे का समय सामान्य अनुमान है।',
      stages: [
        { label: 'तहसीलदार के सामने अर्जी या आपत्ति', time: 'कुछ सप्ताह से कुछ महीने', detail: 'पक्षकारों को नोटिस, इश्तहार, पटवारी का प्रतिवेदन और मौका जांच, फिर आदेश।' },
        { label: 'SDO (राजस्व) को अपील', time: 'समय सीमा के अंदर', detail: 'तहसीलदार के आदेश के खिलाफ। आगे की अपील या पुनरीक्षण उच्च राजस्व अधिकारियों के पास।' },
        { label: 'मालिकाना हक, बंटवारे या निषेधाज्ञा का सिविल केस', time: 'कई महीने से कुछ साल', detail: 'स्वामित्व या हिस्से पर विवाद हो तो दुर्ग के सिविल कोर्ट में दायर। बिक्री या निर्माण रोकने के लिए शुरुआत में ही अस्थायी निषेधाज्ञा मांगी जा सकती है।' },
        { label: 'धोखाधड़ी या अतिचार पर आपराधिक शिकायत', time: 'साथ-साथ', detail: 'कूटरचित दस्तावेज़ या ज़बरदस्ती कब्ज़े की रिपोर्ट पुलिस को या मजिस्ट्रेट के सामने परिवाद से की जा सकती है।' },
        { label: 'रिकॉर्ड में अमल', time: 'अंतिम आदेश के बाद', detail: 'डिक्री या राजस्व आदेश तहसील के माध्यम से B-1 और खसरे में दर्ज होता है।' },
      ],
      localNote:
        'भिलाई, रिसाली, भिलाई-चरोदा और दुर्ग के शहरी क्षेत्रों में नगर निगम के संपत्ति कर रिकॉर्ड में अलग से नाम परिवर्तन होता है। भिलाई इस्पात संयंत्र टाउनशिप की जमीन और मकान संयंत्र की अपनी लीज़ शर्तों से चलते हैं, जो राजस्व भूमि से अलग तरह से काम करती हैं।',
      faqs: [
        { q: 'क्या नामांतरण से मैं जमीन का मालिक बन जाता हूं?', a: 'नहीं। नामांतरण राजस्व रिकॉर्ड अपडेट करता है। मालिकाना हक वैध रजिस्टर्ड दस्तावेज़, उत्तराधिकार या कोर्ट की डिक्री से आता है। इसीलिए स्वामित्व के विवाद सिविल कोर्ट में जाते हैं।' },
        { q: 'मेरी जानकारी के बिना नामांतरण हो गया, क्या करूं?', a: 'आप SDO (राजस्व) के पास अपील कर सकते हैं और, जहां हस्तांतरण ही विवादित है, सिविल केस लगा सकते हैं। जल्दी करें, क्योंकि अपील की समय सीमा छोटी होती है।' },
        { q: 'कोई रिश्तेदार बंटवारे से मना कर रहा है, कहां जाऊं?', a: 'राजस्व रिकॉर्ड में दर्ज कृषि भूमि का बंटवारा तहसीलदार के पास मांगा जा सकता है। अगर हिस्सा ही विवादित है, तो सिविल कोर्ट तय करता है।' },
        { q: 'क्या पैतृक संपत्ति में बेटियों का बराबर हिस्सा होता है?', a: 'हिंदू उत्तराधिकार अधिनियम के 2005 संशोधन और सुप्रीम कोर्ट की व्याख्या के अनुसार बेटियां जन्म से सहदायिक हैं और पैतृक संपत्ति में उन्हें बेटों जैसे अधिकार हैं। पहले हुए बंटवारे जैसे तथ्य फिर भी मायने रखते हैं।' },
        { q: 'कोई सालों से मेरी जमीन पर काबिज़ है, क्या मेरी जमीन चली गई?', a: 'अपने आप नहीं। प्रतिकूल कब्ज़े से मालिकाना हक के दावे के लिए 12 साल का खुला, लगातार और विरोधी कब्ज़ा चाहिए, जो काबिज़ व्यक्ति को साबित करना होता है। जल्दी सलाह लें, क्योंकि देरी काबिज़ व्यक्ति के पक्ष में जाती है।' },
        { q: 'दुर्ग में नामांतरण केस में कितना समय लगता है?', a: 'बिना विवाद का नामांतरण कुछ सप्ताह में हो सकता है। विवादित नामांतरण या बंटवारे में कई महीने, और सिविल केस में कुछ साल लग सकते हैं। पूरे दस्तावेज़ों से समय कम होता है।' },
        { q: 'मेरी जमीन भिलाई, जामुल या कुम्हारी में है, केस कहां लगेगा?', a: 'राजस्व केस उस तहसील में जाते हैं जिसके क्षेत्र में गांव या वार्ड है, जैसे भिलाई-3 या दुर्ग। भिलाई, रिसाली, जामुल और कुम्हारी सहित दुर्ग जिले में कहीं की भी जमीन के सिविल केस जिला न्यायालय, दुर्ग के सिविल न्यायालयों में लगते हैं।' },
      ],
    },
  },
}

export default situation
