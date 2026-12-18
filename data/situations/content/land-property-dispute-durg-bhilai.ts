import type { Situation } from '../types'
import { metaBySlug } from '../meta'

// DRAFT: compact version. Expand and set draft:false in meta.ts once reviewed.
const situation: Situation = {
  ...metaBySlug['land-property-dispute-durg-bhilai'],
  updated: '2026-12-19',
  keywords: ['namantaran Durg', 'नामांतरण दुर्ग', 'zameen vivad Bhilai', 'batwara case Durg', 'land dispute lawyer Durg', 'Bhuiyan B1 khasra'],
  content: {
    en: {
      title: 'Land, mutation (namantaran) and partition disputes in Durg-Bhilai',
      metaTitle: 'Land, Namantaran & Batwara Disputes in Durg-Bhilai | What to Do',
      metaDescription: 'Mutation (namantaran) rejected, partition (batwara) dispute or someone occupying your land in Durg or Bhilai? How tehsil, SDO and civil court cases work under the Chhattisgarh Land Revenue Code.',
      answer:
        'In Durg district, mutation (namantaran), partition (batwara) and demarcation (seemankan) of agricultural land are decided by the Tehsildar under the Chhattisgarh Land Revenue Code, 1959, with appeal to the SDO (Revenue). Disputes about who actually owns the land go to the civil court — a mutation entry records possession and revenue liability but does not by itself make anyone the owner.',
      steps: [
        { title: 'Get the current land records', body: 'Download B-1, khasra and naksha for the khasra number from the Bhuiyan portal, then take certified copies from the tehsil office for use in any case.' },
        { title: 'Check the registry trail', body: 'Collect sale deeds, gift deeds, wills or partition papers. Check at the Sub-Registrar office, Durg, whether any other transfer has been registered.' },
        { title: 'Watch for the proclamation (ishtehar)', body: 'When a mutation application is filed, objections are invited. File your objection before the tehsil on time — it is much harder to undo an entry later.' },
        { title: 'Preserve proof of possession', body: 'Crop records, electricity or water bills, tax receipts, photos with dates, and witness details. Possession evidence decides many disputes.' },
        { title: 'If you are dispossessed, act quickly', body: 'There are short time limits — for example, a suit to recover possession under Section 6 of the Specific Relief Act must be filed within 6 months of dispossession.' },
      ],
      law: [
        { subject: 'Mutation (namantaran)', newLaw: 'CG Land Revenue Code, Section 110', oldLaw: 'Unchanged' },
        { subject: 'Partition of holding (batwara)', newLaw: 'CG Land Revenue Code, Section 178', oldLaw: 'Unchanged' },
        { subject: 'Demarcation (seemankan)', newLaw: 'CG Land Revenue Code, Section 129', oldLaw: 'Unchanged' },
        { subject: 'Appeal against revenue orders', newLaw: 'CG Land Revenue Code, Section 44', oldLaw: 'Unchanged' },
        { subject: 'Restoring a bhumiswami wrongly dispossessed', newLaw: 'CG Land Revenue Code, Section 250', oldLaw: 'Unchanged' },
        { subject: 'Recovery of possession within 6 months', newLaw: 'Specific Relief Act, Section 6', oldLaw: 'Unchanged' },
        { subject: 'Criminal trespass', newLaw: 'BNS Section 329', oldLaw: 'IPC Sections 441, 447' },
      ],
      documents: [
        'B-1, khasra (P-II) and naksha — certified copies',
        'Registry / sale deed, gift deed, will or family partition papers',
        'Earlier mutation orders and tehsil case papers',
        'Proof of possession — bills, tax receipts, crop records, dated photos',
        'Family tree (vanshavali) in inheritance and partition matters',
      ],
      processIntro: 'Revenue matters run in the tehsil and SDO courts of Durg district; title and injunction suits run in the civil courts at the District Court, Durg.',
      stages: [
        { label: 'Application or objection before Tehsildar', time: 'Weeks to months', detail: 'Notice to parties, proclamation, patwari report and order.' },
        { label: 'Appeal to SDO (Revenue)', time: 'Within the limitation period', detail: 'Against the Tehsildar\'s order.' },
        { label: 'Civil suit for title or injunction', time: 'Months to years', detail: 'Filed in the civil court at Durg when ownership itself is disputed. Temporary injunction can be sought at the start.' },
      ],
      faqs: [
        { q: 'Does namantaran make me the owner of the land?', a: 'No. Mutation updates the revenue record. Ownership comes from a valid registered document, inheritance or a court decree. That is why title disputes go to the civil court.' },
        { q: 'My mutation was done without my knowledge. What can I do?', a: 'You can file an appeal before the SDO (Revenue) and, where the transfer itself is disputed, a civil suit. Act quickly, because appeals have time limits.' },
        { q: 'A relative is refusing partition. Where do I go?', a: 'Partition of agricultural holdings recorded in revenue records can be sought before the Tehsildar. If the share itself is disputed, the civil court decides it.' },
      ],
    },
    hi: {
      title: 'दुर्ग-भिलाई में जमीन विवाद, नामांतरण और बंटवारा मामले',
      metaTitle: 'दुर्ग-भिलाई में जमीन, नामांतरण और बंटवारा विवाद | क्या करें',
      metaDescription: 'दुर्ग या भिलाई में नामांतरण खारिज हुआ, बंटवारे का विवाद है या कोई आपकी जमीन पर कब्ज़ा कर रहा है? छत्तीसगढ़ भू-राजस्व संहिता के तहत तहसील, SDO और सिविल कोर्ट में केस कैसे चलते हैं।',
      answer:
        'दुर्ग जिले में कृषि भूमि का नामांतरण, बंटवारा और सीमांकन छत्तीसगढ़ भू-राजस्व संहिता, 1959 के तहत तहसीलदार तय करते हैं, और अपील SDO (राजस्व) के पास होती है। जमीन का असली मालिक कौन है, यह विवाद सिविल कोर्ट में जाता है — नामांतरण की प्रविष्टि कब्ज़ा और लगान दर्ज करती है, अपने-आप किसी को मालिक नहीं बनाती।',
      steps: [
        { title: 'ताज़ा भू-अभिलेख निकालें', body: 'खसरा नंबर के लिए भुइयां पोर्टल से B-1, खसरा और नक्शा डाउनलोड करें, फिर केस में उपयोग के लिए तहसील कार्यालय से सत्यापित प्रतियां लें।' },
        { title: 'रजिस्ट्री का सिलसिला जांचें', body: 'बिक्री विलेख, दानपत्र, वसीयत या बंटवारे के कागज़ इकट्ठा करें। उप-पंजीयक कार्यालय, दुर्ग में जांचें कि कोई और हस्तांतरण तो दर्ज नहीं हुआ।' },
        { title: 'इश्तहार पर नज़र रखें', body: 'नामांतरण आवेदन लगने पर आपत्तियां मांगी जाती हैं। तहसील में समय पर आपत्ति दर्ज करें — बाद में प्रविष्टि पलटवाना बहुत कठिन होता है।' },
        { title: 'कब्ज़े के सबूत संभालें', body: 'फसल रिकॉर्ड, बिजली या पानी के बिल, टैक्स रसीदें, तारीख वाली फोटो और गवाहों की जानकारी। कई विवाद कब्ज़े के सबूत से ही तय होते हैं।' },
        { title: 'कब्ज़ा छिन गया हो तो तुरंत कदम उठाएं', body: 'समय सीमाएं छोटी हैं — जैसे विशिष्ट अनुतोष अधिनियम की धारा 6 के तहत कब्ज़ा वापसी का दावा बेदखली के 6 महीने के अंदर करना होता है।' },
      ],
      law: [
        { subject: 'नामांतरण', newLaw: 'छ.ग. भू-राजस्व संहिता, धारा 110', oldLaw: 'अपरिवर्तित' },
        { subject: 'खाते का बंटवारा', newLaw: 'छ.ग. भू-राजस्व संहिता, धारा 178', oldLaw: 'अपरिवर्तित' },
        { subject: 'सीमांकन', newLaw: 'छ.ग. भू-राजस्व संहिता, धारा 129', oldLaw: 'अपरिवर्तित' },
        { subject: 'राजस्व आदेशों के खिलाफ अपील', newLaw: 'छ.ग. भू-राजस्व संहिता, धारा 44', oldLaw: 'अपरिवर्तित' },
        { subject: 'गलत तरीके से बेदखल भूमिस्वामी को कब्ज़ा वापस', newLaw: 'छ.ग. भू-राजस्व संहिता, धारा 250', oldLaw: 'अपरिवर्तित' },
        { subject: '6 महीने में कब्ज़ा वापसी', newLaw: 'विशिष्ट अनुतोष अधिनियम, धारा 6', oldLaw: 'अपरिवर्तित' },
        { subject: 'आपराधिक अतिचार (ज़बरन घुसना)', newLaw: 'BNS धारा 329', oldLaw: 'IPC धारा 441, 447' },
      ],
      documents: [
        'B-1, खसरा (P-II) और नक्शा — सत्यापित प्रतियां',
        'रजिस्ट्री / बिक्री विलेख, दानपत्र, वसीयत या पारिवारिक बंटवारे के कागज़',
        'पुराने नामांतरण आदेश और तहसील केस के कागज़',
        'कब्ज़े का प्रमाण — बिल, टैक्स रसीदें, फसल रिकॉर्ड, तारीख वाली फोटो',
        'उत्तराधिकार और बंटवारे में वंशावली',
      ],
      processIntro: 'राजस्व मामले दुर्ग जिले के तहसील और SDO न्यायालयों में चलते हैं; स्वामित्व और निषेधाज्ञा (स्टे) के दावे जिला न्यायालय, दुर्ग के सिविल कोर्ट में।',
      stages: [
        { label: 'तहसीलदार के सामने आवेदन या आपत्ति', time: 'सप्ताहों से महीनों', detail: 'पक्षकारों को नोटिस, इश्तहार, पटवारी रिपोर्ट और आदेश।' },
        { label: 'SDO (राजस्व) में अपील', time: 'परिसीमा अवधि के अंदर', detail: 'तहसीलदार के आदेश के खिलाफ।' },
        { label: 'स्वामित्व या स्टे के लिए सिविल दावा', time: 'महीनों से वर्षों', detail: 'जब मालिकाना हक ही विवादित हो तो दुर्ग के सिविल कोर्ट में। शुरुआत में ही अस्थायी निषेधाज्ञा मांगी जा सकती है।' },
      ],
      faqs: [
        { q: 'क्या नामांतरण से मैं जमीन का मालिक बन जाता हूं?', a: 'नहीं। नामांतरण केवल राजस्व रिकॉर्ड अपडेट करता है। मालिकाना हक वैध पंजीकृत दस्तावेज़, उत्तराधिकार या कोर्ट डिक्री से आता है। इसीलिए स्वामित्व विवाद सिविल कोर्ट में जाते हैं।' },
        { q: 'मेरी जानकारी के बिना नामांतरण हो गया, क्या करूं?', a: 'आप SDO (राजस्व) के सामने अपील कर सकते हैं और जहां हस्तांतरण ही विवादित हो, वहां सिविल दावा। जल्दी करें, क्योंकि अपील की समय सीमा होती है।' },
        { q: 'कोई रिश्तेदार बंटवारा नहीं करने दे रहा, कहां जाएं?', a: 'राजस्व रिकॉर्ड में दर्ज कृषि खाते का बंटवारा तहसीलदार के सामने मांगा जा सकता है। हिस्सा ही विवादित हो तो सिविल कोर्ट तय करता है।' },
      ],
    },
  },
}

export default situation
