import type { Situation } from '../types'
import { metaBySlug } from '../meta'

const situation: Situation = {
  ...metaBySlug['bank-account-freeze-cyber-crime-durg'],
  updated: '2026-12-19',
  keywords: [
    'Supela Bhilai police station case', 'Bhilai lawyer District Court Durg',
    'bank account freeze Durg', 'bank account unfreeze kaise kare', 'बैंक अकाउंट फ्रीज', 'cyber cell lien removal',
    'account debit freeze Bhilai', 'NCRP complaint account freeze', 'BNSS 106 freeze', 'CrPC 102 bank freeze', '1930 complaint account hold',
  ],
  content: {
    en: {
      title: 'Bank account frozen? How to get a cyber cell freeze or lien removed in Durg-Bhilai',
      metaTitle: 'Bank Account Frozen by Cyber Cell? Unfreeze / Lien Removal — Durg, Bhilai',
      metaDescription:
        'Bank account frozen or amount put on hold after a cyber complaint? Find out who froze it, how to write to the investigating officer, and when to apply to court (BNSS 106 / 503) — for Durg and Bhilai account holders.',
      answer:
        'Most freezes happen because a police station or cyber cell — often in another state — asked your bank to hold money linked to a fraud complaint, using police seizure powers under BNSS Section 106 (old CrPC 102). To get it lifted, first find out from the bank which authority asked for it and the complaint number, then give that officer proof that your money is legitimate; if that fails, apply to the court for release or approach the High Court.',
      caution: 'Anyone who calls offering to "unfreeze" your account for a fee is very likely another fraud. Deal only with the bank, the investigating officer and your advocate.',
      steps: [
        { title: 'Get the reason from your bank in writing', body: 'Visit your home branch and ask for a written reply or email stating: who asked for the freeze (police station / cyber cell and state), the complaint or acknowledgement number, the date, and whether the whole account is frozen or only a specific amount is marked as lien.' },
        { title: 'Check: full freeze or lien on an amount?', body: 'A "lien" blocks only the disputed amount; a "debit freeze" blocks all withdrawals. The remedy and urgency are different, so note exactly what the bank has done.' },
        { title: 'Write down the money trail', body: 'Identify the credit that triggered the complaint — who sent it, when, how much and why (sale of goods, service, rent, loan repayment). Collect invoices, delivery proof, chats, the buyer\'s details and your bank statement for the period.' },
        { title: 'Do not move money around', body: 'Do not open new accounts to receive payments, transfer remaining balances from other accounts in panic, or ask others to send money to you. These steps can look suspicious in the investigation.' },
        { title: 'Contact the investigating officer properly', body: 'Through your advocate, send a written representation (email and post) to the officer handling the complaint, with your documents, asking for release of your account or of the amount above the disputed sum. Keep proof of sending.' },
        { title: 'Keep any police notice safe and respond in time', body: 'If you receive a notice to join the investigation, respond through your advocate within the time given. Ignoring it can turn you from an account holder into a suspect.' },
      ],
      law: [
        { subject: 'Police power to seize property, including bank accounts', newLaw: 'BNSS Section 106', oldLaw: 'CrPC Section 102' },
        { subject: 'Court order for custody / release of seized property during a case', newLaw: 'BNSS Section 497', oldLaw: 'CrPC Section 451' },
        { subject: 'Release of seized property when no trial is pending', newLaw: 'BNSS Section 503', oldLaw: 'CrPC Section 457' },
        { subject: 'Attachment of proceeds of crime by court order', newLaw: 'BNSS Section 107', oldLaw: 'No direct equivalent' },
        { subject: 'Cheating', newLaw: 'BNS Section 318', oldLaw: 'IPC Section 420' },
        { subject: 'Online fraud by impersonation / identity theft', newLaw: 'IT Act Sections 66C, 66D', oldLaw: 'Same (IT Act unchanged)' },
        { subject: 'Writ petition against illegal or excessive freeze', newLaw: 'Article 226, Constitution of India', oldLaw: 'Same' },
      ],
      documents: [
        'Bank\'s written reply / email about the freeze, with authority name and complaint number',
        'Bank statement for at least the last 3–6 months',
        'Proof of the disputed credit — invoice, bill, delivery proof, agreement, chats with the payer',
        'Aadhaar, PAN and KYC documents submitted to the bank',
        'GST registration, Udyam certificate or shop licence, if it is a business account',
        'Income tax returns, if available',
        'Any police notice, NCRP / 1930 complaint reference, or FIR copy',
      ],
      processIntro:
        'The freeze is often requested by a police station outside Chhattisgarh, so the "right forum" depends on where the complaint is registered. Work from Durg can still start immediately — finding the authority, sending documents and preparing the court application.',
      stages: [
        { label: 'Freeze or lien by bank', time: 'Day 0', detail: 'Bank acts on a request from police / cyber cell, usually linked to a complaint on the National Cyber Crime Reporting Portal or helpline 1930.' },
        { label: 'Identify the authority and complaint', time: 'Day 1–3', detail: 'Written details from the bank. Without these, no effective step can be taken.' },
        { label: 'Representation to the investigating officer', time: 'Week 1–2', detail: 'Documents showing the money is legitimate are sent, asking for release or a no-objection letter (NOC) to the bank.' },
        { label: 'Court application for release', time: 'A few weeks', detail: 'If the officer does not act, an application is filed before the competent Magistrate (BNSS 503 / 497) — which may be in the district where the complaint is registered.' },
        { label: 'High Court writ', time: 'Weeks to months', detail: 'Where the freeze is indefinite, on the whole account for a small disputed amount, or without any case being registered, a writ petition may be filed — in the Chhattisgarh High Court, Bilaspur, or the High Court with jurisdiction.' },
        { label: 'Bank compliance', time: 'Days after order / NOC', detail: 'Bank lifts the freeze or releases the amount on receiving the court order or police NOC.' },
      ],
      localNote:
        'Several High Courts have said that freezing an entire account for a small disputed amount, or keeping it frozen indefinitely without reporting the seizure to a magistrate as the law requires, can be disproportionate. Every case still depends on its facts.',
      faqs: [
        { q: 'Why was my account frozen without any notice?', a: 'Police can ask a bank to hold money quickly to stop it from moving further in a fraud chain. Prior notice to the account holder is not usually given, but the seizure is meant to be reported to a magistrate and you can challenge it.' },
        { q: 'Can the bank freeze my whole account for a small amount?', a: 'Banks often apply a full debit freeze when instructions are unclear. You can ask the investigating officer and, if needed, the court to restrict the hold to the disputed amount so that the rest of your money is released.' },
        { q: 'The freeze is from a police station in another state. Do I have to travel there?', a: 'Not always. Representations can be sent by email and post, and many steps can be handled through an advocate. If a court application is needed in that district, it is coordinated with a local advocate there.' },
        { q: 'Will I be arrested because money came into my account?', a: 'Receiving disputed money does not by itself make you an accused. Problems arise when you ignore notices or cannot explain the transaction. Respond through an advocate and keep your documents ready.' },
        { q: 'How long does it take to unfreeze a bank account?', a: 'If the officer is satisfied with your documents, it can be a few weeks. If a court application or High Court petition is needed, it can take longer. Starting early with complete papers saves the most time.' },
        { q: 'Can I withdraw my salary or business money from a frozen account?', a: 'Not until the bank receives a release instruction. You can ask the officer or the court for release of the amount beyond the disputed sum, especially salary or business working capital.' },
        { q: 'I live in Bhilai and my account is with a Bhilai branch. Where do I start?', a: 'Start with your home branch in Bhilai or Durg to get the freeze details in writing. If the complaint is registered with the Durg district cyber cell or a Bhilai police station, the representation goes to that officer and any court application is made at the District Court, Durg.' },
      ],
    },
    hi: {
      title: 'बैंक अकाउंट फ्रीज हो गया? दुर्ग-भिलाई में साइबर सेल फ्रीज या लियन कैसे हटवाएं',
      metaTitle: 'साइबर सेल ने बैंक अकाउंट फ्रीज किया? अनफ्रीज / लियन हटाने का तरीका — दुर्ग, भिलाई',
      metaDescription:
        'साइबर शिकायत के बाद बैंक अकाउंट फ्रीज या रकम होल्ड हो गई? पता करें किसने फ्रीज किया, जांच अधिकारी को कैसे लिखें और कब कोर्ट जाएं (BNSS 106 / 503) — दुर्ग और भिलाई के खाताधारकों के लिए।',
      answer:
        'ज़्यादातर फ्रीज इसलिए होते हैं क्योंकि किसी थाने या साइबर सेल — अक्सर दूसरे राज्य के — ने फ्रॉड शिकायत से जुड़ी रकम रोकने के लिए BNSS धारा 106 (पुरानी CrPC 102) की ज़ब्ती शक्ति से बैंक को कहा। इसे हटवाने के लिए पहले बैंक से पता करें किस अधिकारी ने कहा और शिकायत नंबर क्या है, फिर उस अधिकारी को अपनी रकम के वैध होने का सबूत दें; बात न बने तो कोर्ट में रिलीज़ की अर्जी या हाईकोर्ट का रास्ता है।',
      caution: 'जो भी फ़ोन करके पैसे लेकर अकाउंट "अनफ्रीज" कराने की बात करे, वह लगभग निश्चित रूप से एक और फ्रॉड है। केवल बैंक, जांच अधिकारी और अपने वकील से बात करें।',
      steps: [
        { title: 'बैंक से कारण लिखित में लें', body: 'अपनी होम ब्रांच जाकर लिखित जवाब या ईमेल मांगें जिसमें हो: किसने फ्रीज कराया (थाना / साइबर सेल और राज्य), शिकायत या एकनॉलेजमेंट नंबर, तारीख, और पूरा अकाउंट फ्रीज है या केवल कुछ रकम पर लियन है।' },
        { title: 'देखें: पूरा फ्रीज या रकम पर लियन?', body: '"लियन" केवल विवादित रकम रोकता है; "डेबिट फ्रीज" सारी निकासी रोक देता है। दोनों का उपाय और जल्दबाज़ी अलग है, इसलिए ठीक-ठीक नोट करें कि बैंक ने क्या किया है।' },
        { title: 'पैसों का पूरा हिसाब लिखें', body: 'वह क्रेडिट पहचानें जिस पर शिकायत हुई — किसने भेजा, कब, कितना और क्यों (सामान की बिक्री, सेवा, किराया, उधार वापसी)। बिल, डिलीवरी का सबूत, चैट, भेजने वाले की जानकारी और उस अवधि का बैंक स्टेटमेंट इकट्ठा करें।' },
        { title: 'घबराकर पैसे इधर-उधर न करें', body: 'पेमेंट लेने के लिए नए खाते न खोलें, दूसरे खातों से बचा पैसा जल्दबाज़ी में ट्रांसफर न करें, और दूसरों से अपने लिए पैसे न मंगवाएं। जांच में ये कदम संदिग्ध लग सकते हैं।' },
        { title: 'जांच अधिकारी से सही तरीके से संपर्क करें', body: 'वकील के माध्यम से शिकायत देख रहे अधिकारी को दस्तावेज़ों के साथ लिखित आवेदन (ईमेल और डाक से) भेजें, जिसमें अकाउंट या विवादित रकम से ऊपर की राशि रिलीज़ करने का अनुरोध हो। भेजने का प्रमाण रखें।' },
        { title: 'पुलिस नोटिस संभालकर रखें और समय पर जवाब दें', body: 'जांच में शामिल होने का नोटिस आए तो दिए गए समय में वकील के माध्यम से जवाब दें। अनदेखा करने पर आप खाताधारक से संदिग्ध बन सकते हैं।' },
      ],
      law: [
        { subject: 'बैंक अकाउंट सहित संपत्ति ज़ब्त करने की पुलिस शक्ति', newLaw: 'BNSS धारा 106', oldLaw: 'CrPC धारा 102' },
        { subject: 'केस के दौरान ज़ब्त संपत्ति की अभिरक्षा / रिलीज़ का कोर्ट आदेश', newLaw: 'BNSS धारा 497', oldLaw: 'CrPC धारा 451' },
        { subject: 'ट्रायल लंबित न हो तब ज़ब्त संपत्ति की रिलीज़', newLaw: 'BNSS धारा 503', oldLaw: 'CrPC धारा 457' },
        { subject: 'कोर्ट आदेश से अपराध की कमाई की कुर्की', newLaw: 'BNSS धारा 107', oldLaw: 'सीधा समकक्ष नहीं' },
        { subject: 'धोखाधड़ी', newLaw: 'BNS धारा 318', oldLaw: 'IPC धारा 420' },
        { subject: 'पहचान चुराकर / दूसरा बनकर ऑनलाइन फ्रॉड', newLaw: 'IT एक्ट धारा 66C, 66D', oldLaw: 'वही (IT एक्ट में बदलाव नहीं)' },
        { subject: 'अवैध या अत्यधिक फ्रीज के खिलाफ रिट याचिका', newLaw: 'संविधान अनुच्छेद 226', oldLaw: 'वही' },
      ],
      documents: [
        'फ्रीज के बारे में बैंक का लिखित जवाब / ईमेल, अधिकारी के नाम और शिकायत नंबर के साथ',
        'कम से कम पिछले 3–6 महीने का बैंक स्टेटमेंट',
        'विवादित क्रेडिट का सबूत — बिल, इनवॉइस, डिलीवरी प्रूफ, एग्रीमेंट, भेजने वाले से चैट',
        'बैंक में जमा आधार, PAN और KYC दस्तावेज़',
        'बिज़नेस अकाउंट हो तो GST रजिस्ट्रेशन, उद्यम सर्टिफिकेट या दुकान लाइसेंस',
        'उपलब्ध हो तो इनकम टैक्स रिटर्न',
        'कोई पुलिस नोटिस, NCRP / 1930 शिकायत संदर्भ, या FIR की कॉपी',
      ],
      processIntro:
        'फ्रीज का अनुरोध अक्सर छत्तीसगढ़ के बाहर के थाने से आता है, इसलिए सही फोरम इस पर निर्भर है कि शिकायत कहां दर्ज है। फिर भी दुर्ग से काम तुरंत शुरू हो सकता है — अधिकारी का पता लगाना, दस्तावेज़ भेजना और कोर्ट अर्जी तैयार करना।',
      stages: [
        { label: 'बैंक द्वारा फ्रीज या लियन', time: 'दिन 0', detail: 'बैंक पुलिस / साइबर सेल के अनुरोध पर कार्रवाई करता है, जो आमतौर पर नेशनल साइबर क्राइम रिपोर्टिंग पोर्टल या हेल्पलाइन 1930 की शिकायत से जुड़ा होता है।' },
        { label: 'अधिकारी और शिकायत की पहचान', time: 'दिन 1–3', detail: 'बैंक से लिखित जानकारी। इसके बिना कोई प्रभावी कदम नहीं उठ सकता।' },
        { label: 'जांच अधिकारी को आवेदन', time: 'सप्ताह 1–2', detail: 'रकम वैध होने के दस्तावेज़ भेजकर रिलीज़ या बैंक को अनापत्ति पत्र (NOC) देने का अनुरोध।' },
        { label: 'रिलीज़ के लिए कोर्ट अर्जी', time: 'कुछ सप्ताह', detail: 'अधिकारी कार्रवाई न करें तो सक्षम मजिस्ट्रेट के सामने अर्जी (BNSS 503 / 497) — जो उस जिले में हो सकती है जहां शिकायत दर्ज है।' },
        { label: 'हाईकोर्ट रिट', time: 'सप्ताहों से महीनों', detail: 'जहां फ्रीज अनिश्चितकाल का हो, छोटी विवादित रकम के लिए पूरे अकाउंट पर हो, या कोई केस दर्ज ही न हो, वहां रिट याचिका — छत्तीसगढ़ हाईकोर्ट, बिलासपुर या क्षेत्राधिकार वाले हाईकोर्ट में।' },
        { label: 'बैंक द्वारा पालन', time: 'आदेश / NOC के कुछ दिन बाद', detail: 'कोर्ट आदेश या पुलिस NOC मिलने पर बैंक फ्रीज हटाता है या रकम रिलीज़ करता है।' },
      ],
      localNote:
        'कई हाईकोर्ट कह चुके हैं कि छोटी विवादित रकम के लिए पूरा अकाउंट फ्रीज करना, या कानून के अनुसार मजिस्ट्रेट को ज़ब्ती की सूचना दिए बिना अनिश्चितकाल तक फ्रीज रखना, अनुपातहीन हो सकता है। फिर भी हर मामला अपने तथ्यों पर निर्भर है।',
      faqs: [
        { q: 'मेरा अकाउंट बिना नोटिस के फ्रीज क्यों हुआ?', a: 'पुलिस फ्रॉड की चेन में पैसा आगे जाने से रोकने के लिए बैंक से तुरंत रकम रोकने को कह सकती है। खाताधारक को पहले नोटिस आमतौर पर नहीं दिया जाता, पर ज़ब्ती की सूचना मजिस्ट्रेट को देनी होती है और आप इसे चुनौती दे सकते हैं।' },
        { q: 'क्या छोटी रकम के लिए बैंक पूरा अकाउंट फ्रीज कर सकता है?', a: 'निर्देश साफ न हों तो बैंक अक्सर पूरा डेबिट फ्रीज लगा देते हैं। आप जांच अधिकारी से और ज़रूरत हो तो कोर्ट से होल्ड को केवल विवादित रकम तक सीमित कराने का अनुरोध कर सकते हैं, ताकि बाकी पैसा मिल जाए।' },
        { q: 'फ्रीज दूसरे राज्य के थाने से है, क्या वहां जाना पड़ेगा?', a: 'हमेशा नहीं। आवेदन ईमेल और डाक से भेजे जा सकते हैं और कई काम वकील के माध्यम से हो जाते हैं। उस जिले में कोर्ट अर्जी ज़रूरी हो तो वहां के स्थानीय वकील से समन्वय किया जाता है।' },
        { q: 'मेरे खाते में पैसा आया, क्या मुझे गिरफ्तार किया जाएगा?', a: 'केवल विवादित पैसा आने से आप आरोपी नहीं बन जाते। दिक्कत तब होती है जब आप नोटिस अनदेखा करते हैं या लेनदेन समझा नहीं पाते। वकील के माध्यम से जवाब दें और दस्तावेज़ तैयार रखें।' },
        { q: 'बैंक अकाउंट अनफ्रीज होने में कितना समय लगता है?', a: 'अधिकारी आपके दस्तावेज़ों से संतुष्ट हों तो कुछ सप्ताह। कोर्ट अर्जी या हाईकोर्ट याचिका की ज़रूरत पड़े तो ज़्यादा समय लग सकता है। जल्दी और पूरे कागज़ों के साथ शुरुआत करने से सबसे ज़्यादा समय बचता है।' },
        { q: 'क्या फ्रीज अकाउंट से सैलरी या बिज़नेस का पैसा निकाल सकते हैं?', a: 'जब तक बैंक को रिलीज़ का निर्देश न मिले, नहीं। आप अधिकारी या कोर्ट से विवादित रकम से ऊपर की राशि — खासकर सैलरी या बिज़नेस की कार्यशील पूंजी — रिलीज़ करने का अनुरोध कर सकते हैं।' },
        { q: 'मैं भिलाई में रहता हूं और खाता भिलाई की शाखा में है, शुरुआत कहां से करूं?', a: 'पहले भिलाई या दुर्ग की अपनी होम ब्रांच से फ्रीज की जानकारी लिखित में लें। शिकायत दुर्ग जिले के साइबर सेल या भिलाई के किसी थाने में दर्ज है, तो आवेदन उसी अधिकारी को जाता है और कोई भी कोर्ट अर्जी जिला न्यायालय, दुर्ग में लगती है।' },
      ],
    },
  },
}

export default situation
