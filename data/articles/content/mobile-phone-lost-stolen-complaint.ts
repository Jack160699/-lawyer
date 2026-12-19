import type { Article } from '../types'

const article: Article = {
  slug: 'mobile-phone-lost-stolen-complaint',
  category: 'criminal',
  updated: '2026-12-19',
  label: { en: 'Lost or stolen mobile', hi: 'मोबाइल गुम या चोरी' },
  waTopic: 'mobile chori / gum',
  keywords: ['mobile chori complaint durg', 'lost mobile complaint bhilai', 'ceir block imei', 'sanchar saathi lost phone', 'phone stolen what to do', 'मोबाइल चोरी हो जाए तो क्या करें', 'गुम मोबाइल की रिपोर्ट'],
  related: ['bank-account-freeze-cyber-crime-durg'],
  content: {
    en: {
      title: 'Mobile phone lost or stolen in Durg or Bhilai: complaint, blocking, and protecting your bank accounts',
      metaTitle: 'Lost or Stolen Mobile in Durg & Bhilai — Police Report, Block IMEI on Sanchar Saathi (CEIR), Bank Safety',
      metaDescription: 'What to do in the first hour after your phone is stolen or lost in Durg or Bhilai: block UPI and banking, get a duplicate SIM, file a police report, block the IMEI on Sanchar Saathi (CEIR), and what to do if the phone is found.',
      intro: 'Losing a phone today means more than losing a device; it holds your bank apps, photos and identity. Acting in the right order in the first hour protects your money first, and gives the best chance of getting the phone back.',
      answer: 'First block your SIM and bank, UPI and wallet access through the bank\'s helpline. Then file a report at the police station, theft as an FIR, or a lost-article report if it was lost. With that report number, block the phone\'s IMEI on the government\'s Sanchar Saathi (CEIR) portal so it cannot be used on Indian networks and can be traced. Get a duplicate SIM from your operator.',
      sections: [
        { h: 'The first hour: protect your money', ordered: true, list: [
          'Call your mobile operator to block the SIM, so OTPs cannot be received.',
          'Call your bank\'s 24-hour helpline to block mobile banking, UPI and cards linked to the phone.',
          'Change passwords of email and important apps from another device, and log out of all sessions.',
          'If any money has already been taken, call 1930 immediately and report on cybercrime.gov.in.',
        ] },
        { h: 'Police report: FIR or lost report', p: ['If the phone was snatched or stolen, it is theft, a cognizable offence, and an FIR should be registered at the police station of the area where it happened, such as Supela, Bhilai Nagar or the Durg Kotwali. If the phone was simply lost, a lost-article report is made. Chhattisgarh Police also provides online reporting for some services; ask at the station or check the official police website.', 'Carry the phone\'s IMEI number (printed on the box and bill), the bill, and your ID. The report number is needed for blocking and insurance claims.'] },
        { h: 'Block the IMEI on Sanchar Saathi (CEIR)', list: [
          'Go to the Sanchar Saathi portal of the Department of Telecommunications and choose the option to block a lost or stolen mobile.',
          'Enter the phone numbers, IMEI, make and model, the police report number, and your ID details.',
          'Verify with an OTP on your duplicate or alternate number.',
          'Keep the request ID. The phone is blocked across networks, and traceability alerts help the police.',
        ] },
        { h: 'If the phone is found', p: ['Use the same portal to unblock the IMEI once you have the phone back, and inform the police station so the report can be closed. If the police recover it, you may need to apply for its release, with the bill and ID, if it was seized in a case.'] },
        { h: 'Buying a second-hand phone?', p: ['Check the IMEI on the Sanchar Saathi portal before buying. A blocked or duplicate IMEI is a sign the phone may be stolen. Keep a written receipt from the seller with their ID, because possessing stolen property knowingly is an offence.'] },
      ],
      faqs: [
        { q: 'Is an FIR needed for a lost phone?', a: 'For a lost phone, a lost-article report is enough. For theft or snatching, an FIR should be registered.' },
        { q: 'Where do I find my IMEI number?', a: 'On the phone box, the purchase bill, or by dialling *#06# on the phone, which you should note down in advance.' },
        { q: 'Can police trace a phone after IMEI blocking?', a: 'Blocking on CEIR also enables traceability alerts when a SIM is used in the phone, which helps the police.' },
        { q: 'Will blocking stop my phone forever?', a: 'No. You can unblock it on the same portal once you recover it.' },
        { q: 'Money was debited after my phone was stolen. What now?', a: 'Call 1930 at once, report on cybercrime.gov.in, inform your bank in writing, and mention it in the police report.' },
      ],
    },
    hi: {
      title: 'दुर्ग या भिलाई में मोबाइल गुम या चोरी: शिकायत, ब्लॉक करना, और बैंक खातों की सुरक्षा',
      metaTitle: 'दुर्ग और भिलाई में मोबाइल गुम या चोरी — पुलिस रिपोर्ट, संचार साथी (CEIR) पर IMEI ब्लॉक, बैंक सुरक्षा',
      metaDescription: 'दुर्ग या भिलाई में फोन चोरी या गुम होने के पहले घंटे में क्या करें: UPI और बैंकिंग ब्लॉक, डुप्लिकेट सिम, पुलिस रिपोर्ट, संचार साथी (CEIR) पर IMEI ब्लॉक, और फोन मिल जाए तो क्या करें।',
      intro: 'आज फोन खोना सिर्फ एक उपकरण खोना नहीं है; उसमें आपके बैंक ऐप, फोटो और पहचान सब होते हैं। पहले घंटे में सही क्रम में कदम उठाने से पहले आपका पैसा बचता है, और फोन वापस मिलने की सबसे अच्छी संभावना बनती है।',
      answer: 'सबसे पहले सिम और बैंक के हेल्पलाइन से बैंकिंग, UPI और वॉलेट ब्लॉक कराएं। फिर थाने में रिपोर्ट दें, चोरी हो तो FIR, गुम हो तो गुमशुदगी रिपोर्ट। उस रिपोर्ट नंबर से सरकार के संचार साथी (CEIR) पोर्टल पर फोन का IMEI ब्लॉक करें, ताकि वह भारत के नेटवर्क पर उपयोग न हो और ट्रेस हो सके। ऑपरेटर से डुप्लिकेट सिम लें।',
      sections: [
        { h: 'पहला घंटा: अपना पैसा बचाएं', ordered: true, list: [
          'मोबाइल ऑपरेटर को कॉल करके सिम ब्लॉक कराएं, ताकि OTP न आ सकें।',
          'बैंक की 24 घंटे की हेल्पलाइन पर कॉल करके फोन से जुड़ी मोबाइल बैंकिंग, UPI और कार्ड ब्लॉक कराएं।',
          'दूसरे उपकरण से ईमेल और ज़रूरी ऐप के पासवर्ड बदलें, और सभी सेशन से लॉग आउट करें।',
          'अगर पैसा निकल चुका हो तो तुरंत 1930 पर कॉल करें और cybercrime.gov.in पर रिपोर्ट करें।',
        ] },
        { h: 'पुलिस रिपोर्ट: FIR या गुमशुदगी रिपोर्ट', p: ['फोन छीना या चुराया गया हो तो यह चोरी है, एक संज्ञेय अपराध, और घटना वाले क्षेत्र के थाने, जैसे सुपेला, भिलाई नगर या दुर्ग कोतवाली, में FIR दर्ज होनी चाहिए। फोन केवल गुम हुआ हो तो गुमशुदगी रिपोर्ट बनती है। छत्तीसगढ़ पुलिस कुछ सेवाओं के लिए ऑनलाइन रिपोर्टिंग भी देती है; थाने में पूछें या पुलिस की आधिकारिक वेबसाइट देखें।', 'फोन का IMEI नंबर (डिब्बे और बिल पर छपा), बिल, और अपना पहचान पत्र साथ ले जाएं। ब्लॉक करने और बीमा दावे के लिए रिपोर्ट नंबर चाहिए।'] },
        { h: 'संचार साथी (CEIR) पर IMEI ब्लॉक करें', list: [
          'दूरसंचार विभाग के संचार साथी पोर्टल पर जाएं और गुम या चोरी मोबाइल ब्लॉक करने का विकल्प चुनें।',
          'फोन नंबर, IMEI, कंपनी और मॉडल, पुलिस रिपोर्ट नंबर, और अपने पहचान विवरण भरें।',
          'अपने डुप्लिकेट या दूसरे नंबर पर OTP से सत्यापित करें।',
          'अनुरोध ID संभालकर रखें। फोन सभी नेटवर्क पर ब्लॉक हो जाता है, और ट्रेसिंग अलर्ट पुलिस की मदद करते हैं।',
        ] },
        { h: 'फोन मिल जाए तो', p: ['फोन वापस मिलने पर उसी पोर्टल से IMEI अनब्लॉक करें, और थाने को बताएं ताकि रिपोर्ट बंद हो सके। पुलिस बरामद करे और फोन किसी केस में ज़ब्त हो, तो बिल और पहचान के साथ रिहाई का आवेदन देना पड़ सकता है।'] },
        { h: 'सेकंड-हैंड फोन खरीद रहे हैं?', p: ['खरीदने से पहले संचार साथी पोर्टल पर IMEI जांचें। ब्लॉक या डुप्लिकेट IMEI इस बात का संकेत है कि फोन चोरी का हो सकता है। विक्रेता की पहचान के साथ लिखित रसीद लें, क्योंकि जानते हुए चोरी का सामान रखना अपराध है।'] },
      ],
      faqs: [
        { q: 'क्या गुम फोन के लिए FIR ज़रूरी है?', a: 'गुम फोन के लिए गुमशुदगी रिपोर्ट काफी है। चोरी या छीनने में FIR दर्ज होनी चाहिए।' },
        { q: 'IMEI नंबर कहां मिलेगा?', a: 'फोन के डिब्बे, खरीद बिल पर, या फोन पर *#06# डायल करके, जिसे पहले से नोट कर लेना चाहिए।' },
        { q: 'क्या IMEI ब्लॉक के बाद पुलिस फोन ट्रेस कर सकती है?', a: 'CEIR पर ब्लॉक करने से फोन में सिम डलते ही ट्रेसिंग अलर्ट भी जाते हैं, जिससे पुलिस को मदद मिलती है।' },
        { q: 'क्या ब्लॉक करने से फोन हमेशा के लिए बंद हो जाएगा?', a: 'नहीं। फोन वापस मिलने पर उसी पोर्टल पर अनब्लॉक कर सकते हैं।' },
        { q: 'फोन चोरी के बाद खाते से पैसे कट गए, अब क्या?', a: 'तुरंत 1930 पर कॉल करें, cybercrime.gov.in पर रिपोर्ट करें, बैंक को लिखित में बताएं, और पुलिस रिपोर्ट में इसका उल्लेख करें।' },
      ],
    },
  },
}

export default article
