import type { Article } from '../types'

const article: Article = {
  slug: 'upi-fraud-wrong-transfer',
  category: 'cyber',
  updated: '2026-12-19',
  label: { en: 'UPI wrong transfer or failed payment', hi: 'UPI गलत ट्रांसफर या फेल पेमेंट' },
  waTopic: 'UPI galat transfer',
  keywords: ['upi wrong transfer money back', 'galat upi id par paise chale gaye', 'upi failed transaction refund', 'npci complaint upi', 'upi fraud complaint', 'गलत यूपीआई पर पैसे चले गए', 'यूपीआई पेमेंट फेल पैसा कटा'],
  related: ['bank-account-freeze-cyber-crime-durg'],
  content: {
    en: {
      title: 'Money sent to the wrong UPI ID, or debited in a failed payment: how to get it back',
      metaTitle: 'UPI Wrong Transfer or Failed Payment — Refund Steps, NPCI Complaint, Bank Ombudsman, Legal Options',
      metaDescription: 'Sent money to the wrong UPI ID or mobile number, or money debited but payment failed? Steps through your UPI app and bank, NPCI dispute, RBI timelines and compensation for failed transactions, the Ombudsman, and legal action if the receiver refuses to return it.',
      intro: 'One wrong digit in a mobile number or UPI ID, and money lands with a stranger. It is a common mistake, and while banks cannot simply pull money back, there is a clear route to recover it.',
      answer: 'For a failed UPI transaction where money is debited but the payment did not go through, the amount should be automatically reversed, generally by the next working day, and RBI rules provide compensation if the bank delays. For money sent to the wrong person, raise a complaint in your UPI app and with your bank immediately; the receiver\'s bank will contact the receiver, but needs their consent to reverse it. If they refuse, you can escalate to the Ombudsman and take legal action.',
      sections: [
        { h: 'Failed transaction, money debited', list: [
          'Wait a short while and check the transaction status; many reverse automatically.',
          'If not reversed, raise a complaint in the UPI app under transaction history, and with your bank.',
          'Under RBI\'s turnaround time framework, failed UPI transactions should be reversed by the next working day (T+1); if not, the bank is liable to pay compensation per day of delay.',
          'Keep screenshots of the transaction and the UTR or reference number.',
        ] },
        { h: 'Money sent to the wrong person', ordered: true, list: [
          'Immediately raise a dispute in your UPI app ("raise complaint" on the transaction) with the UTR number.',
          'Call your bank and give a written complaint asking them to contact the beneficiary\'s bank.',
          'If you know the receiver\'s number, politely request the return and keep a record.',
          'If the bank does not resolve it in 30 days, complain to the RBI Ombudsman through the RBI complaint portal.',
          'If the receiver refuses to return money they know is not theirs, give a police complaint; dishonestly keeping money received by mistake can be an offence of dishonest misappropriation. A civil suit for recovery is also possible.',
        ] },
        { h: 'If it was a fraud, not a mistake', p: ['If someone tricked you into sending money or approving a "collect request", it is cyber fraud. Call 1930 immediately and report on cybercrime.gov.in, so the money can be frozen in the receiving account.'] },
        { h: 'Avoid it next time', list: [
          'Check the name that appears before confirming payment.',
          'Send a small test amount to a new payee for large transfers.',
          'Remember: you never need to enter your UPI PIN to receive money.',
          'Do not approve collect requests from strangers.',
        ] },
      ],
      faqs: [
        { q: 'Can the bank reverse money sent to the wrong UPI ID without the receiver\'s consent?', a: 'Generally no. The receiver\'s bank contacts them; without consent, you need the Ombudsman, police or court route.' },
        { q: 'How long for a failed UPI refund?', a: 'Generally by the next working day under RBI\'s turnaround framework, with compensation for delay.' },
        { q: 'Where do I complain if my bank does nothing?', a: 'To the RBI Ombudsman, after 30 days or on rejection by the bank.' },
        { q: 'The receiver is refusing to return my money. Is it a crime?', a: 'Knowingly keeping money received by mistake can amount to dishonest misappropriation. Give a police complaint and consider a recovery suit.' },
        { q: 'Do I need to enter my PIN to receive money?', a: 'Never. A request asking for your PIN to receive money is a fraud.' },
      ],
    },
    hi: {
      title: 'गलत UPI ID पर पैसे चले गए, या फेल पेमेंट में कट गए: वापस कैसे पाएं',
      metaTitle: 'UPI गलत ट्रांसफर या फेल पेमेंट — रिफंड के कदम, NPCI शिकायत, बैंकिंग लोकपाल, कानूनी विकल्प',
      metaDescription: 'गलत UPI ID या मोबाइल नंबर पर पैसे भेज दिए, या पैसा कटा लेकिन पेमेंट फेल हुआ? UPI ऐप और बैंक से कदम, NPCI विवाद, फेल लेन-देन पर RBI की समय सीमा और मुआवज़ा, लोकपाल, और प्राप्तकर्ता वापस न करे तो कानूनी कार्रवाई।',
      intro: 'मोबाइल नंबर या UPI ID का एक गलत अंक, और पैसा किसी अजनबी के पास पहुंच जाता है। यह आम गलती है, और भले ही बैंक सीधे पैसा वापस नहीं खींच सकते, उसे वापस पाने का साफ रास्ता है।',
      answer: 'फेल UPI लेन-देन में जहां पैसा कटा पर पेमेंट नहीं हुआ, रकम अपने आप लौटनी चाहिए, आमतौर पर अगले कार्य-दिवस तक, और बैंक देरी करे तो RBI नियमों में मुआवज़े का प्रावधान है। गलत व्यक्ति को भेजे पैसे के लिए तुरंत UPI ऐप और बैंक में शिकायत करें; प्राप्तकर्ता का बैंक उससे संपर्क करेगा, लेकिन वापसी के लिए उसकी सहमति चाहिए। वह मना करे तो आप लोकपाल तक जा सकते हैं और कानूनी कार्रवाई कर सकते हैं।',
      sections: [
        { h: 'फेल लेन-देन, पैसा कटा', list: [
          'थोड़ी देर रुकें और लेन-देन की स्थिति देखें; कई अपने आप लौट जाते हैं।',
          'न लौटे तो UPI ऐप में लेन-देन इतिहास से और बैंक में शिकायत करें।',
          'RBI के टर्नअराउंड टाइम ढांचे में फेल UPI लेन-देन अगले कार्य-दिवस (T+1) तक लौटने चाहिए; न लौटे तो बैंक देरी के हर दिन के लिए मुआवज़ा देने का उत्तरदायी है।',
          'लेन-देन और UTR या संदर्भ नंबर के स्क्रीनशॉट रखें।',
        ] },
        { h: 'गलत व्यक्ति को भेजा पैसा', ordered: true, list: [
          'तुरंत UPI ऐप में UTR नंबर के साथ विवाद दर्ज करें (लेन-देन पर "raise complaint")।',
          'बैंक को कॉल करें और लिखित शिकायत दें कि वे लाभार्थी के बैंक से संपर्क करें।',
          'प्राप्तकर्ता का नंबर पता हो तो विनम्रता से वापसी का अनुरोध करें और रिकॉर्ड रखें।',
          'बैंक 30 दिन में न सुलझाए तो RBI शिकायत पोर्टल से RBI लोकपाल में शिकायत करें।',
          'अगर प्राप्तकर्ता जानते हुए कि पैसा उसका नहीं, लौटाने से मना करे, तो पुलिस शिकायत दें; गलती से मिला पैसा बेईमानी से रखना संपत्ति के बेईमानी से दुर्विनियोग का अपराध हो सकता है। वसूली का सिविल वाद भी संभव है।',
        ] },
        { h: 'अगर यह गलती नहीं, फ्रॉड था', p: ['अगर किसी ने धोखे से आपसे पैसा भिजवाया या "कलेक्ट रिक्वेस्ट" मंज़ूर करवाई, तो यह साइबर फ्रॉड है। तुरंत 1930 पर कॉल करें और cybercrime.gov.in पर रिपोर्ट करें, ताकि प्राप्त करने वाले खाते में पैसा फ्रीज़ हो सके।'] },
        { h: 'अगली बार इससे बचें', list: [
          'पेमेंट पक्का करने से पहले दिखने वाला नाम जांचें।',
          'बड़े ट्रांसफर में नए प्राप्तकर्ता को पहले थोड़ी रकम भेजकर देखें।',
          'याद रखें: पैसा पाने के लिए कभी UPI PIN डालने की ज़रूरत नहीं होती।',
          'अजनबियों की कलेक्ट रिक्वेस्ट मंज़ूर न करें।',
        ] },
      ],
      faqs: [
        { q: 'क्या बैंक प्राप्तकर्ता की सहमति के बिना गलत UPI ID पर गया पैसा लौटा सकता है?', a: 'आमतौर पर नहीं। प्राप्तकर्ता का बैंक उससे संपर्क करता है; सहमति न मिले तो लोकपाल, पुलिस या कोर्ट का रास्ता चाहिए।' },
        { q: 'फेल UPI का रिफंड कितने समय में?', a: 'RBI के टर्नअराउंड ढांचे में आमतौर पर अगले कार्य-दिवस तक, देरी पर मुआवज़े के साथ।' },
        { q: 'बैंक कुछ न करे तो कहां शिकायत करें?', a: '30 दिन बाद या बैंक के खारिज करने पर RBI लोकपाल में।' },
        { q: 'प्राप्तकर्ता पैसा लौटाने से मना कर रहा है, क्या यह अपराध है?', a: 'गलती से मिला पैसा जानते हुए रखना बेईमानी से दुर्विनियोग हो सकता है। पुलिस शिकायत दें और वसूली वाद पर विचार करें।' },
        { q: 'क्या पैसा पाने के लिए PIN डालना होता है?', a: 'कभी नहीं। पैसा पाने के लिए PIN मांगने वाला अनुरोध फ्रॉड है।' },
      ],
    },
  },
}

export default article
