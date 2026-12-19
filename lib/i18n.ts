import type { Lang } from './site'

/** Hindi is the default language and lives at the root; English lives under /en.
 *  '/about' -> '/about' (hi) or '/en/about' (en); '/' -> '/' (hi) or '/en' (en) */
export function localePath(lang: Lang, path: string) {
  const clean = path === '' ? '/' : path
  if (lang === 'hi') return clean
  return clean === '/' ? '/en' : `/en${clean}`
}

/** Strip the /en prefix to get the language-neutral path */
export function basePath(pathname: string) {
  if (pathname === '/en') return '/'
  if (pathname.startsWith('/en/')) return pathname.slice(3)
  return pathname
}

export function langFromPath(pathname: string): Lang {
  return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'hi'
}

export const ui = {
  en: {
    skip: 'Skip to content',
    nav: { home: 'Home', situations: 'Situations', articles: 'Articles', about: 'About', contact: 'Contact' },
    langSwitch: 'हिंदी',
    langSwitchLabel: 'हिंदी में पढ़ें',
    call: 'Call',
    callNow: 'Call now',
    whatsapp: 'WhatsApp',
    whatsappConsult: 'WhatsApp consultation',
    shortAnswer: 'Short answer',
    next24: 'What to do in the next 24 hours',
    lawTable: 'New law and old law',
    lawCols: ['What it covers', 'New law (since 1 July 2024)', 'Old law'],
    lawShort: ['New law', 'Old law'],
    documents: 'Documents to keep ready for Durg court',
    process: 'How it works in District Court Durg',
    faqs: 'Questions people in Durg and Bhilai ask',
    related: 'Related situations',
    onThisPage: 'On this page',
    updated: 'Last reviewed',
    draftNote: 'This guide is being expanded. Call for guidance on your specific facts.',
    infoOnly: 'General information only, not legal advice. Every case depends on its own facts.',
    form: {
      title: 'Ask for a callback',
      sub: 'Enter your name and number. WhatsApp opens with your callback request ready to send.',
      name: 'Your name',
      phone: 'Mobile number',
      phonePh: '10-digit mobile number',
      submit: 'Request callback',
      sending: 'Sending…',
      ok: 'WhatsApp is open with your request. Tap send there. Callback number:',
      errName: 'Enter your name.',
      errPhone: 'Enter a valid 10-digit Indian mobile number.',
      fallback: 'WhatsApp did not open. Tap below to send the same request — your name and number are already filled in.',
      consent: 'Your number is used only to call you back about this request.',
    },
    disclaimer: {
      title: 'Disclaimer',
      short: 'This website gives general legal information. It is not an advertisement or solicitation, and reading it does not make you a client.',
      more: 'Read full disclaimer',
      body: [
        'The Bar Council of India does not permit advocates to advertise or solicit work. This website is not an advertisement or solicitation.',
        'By continuing, you confirm that you are visiting on your own to learn about the law, that no one from this office has contacted you or offered any inducement, and that you understand the content here is general information, not legal advice.',
        'Reading this website or contacting through it does not create an advocate–client relationship. Do not act on anything here without advice on your own facts.',
      ],
      agree: 'I agree, continue',
    },
    footer: {
      disclaimer: 'This website is for information only and is not advertising or solicitation under Rule 36 of the Bar Council of India Rules. Content is general and not legal advice; reading it does not create an advocate–client relationship.',
      legalAid: 'Cannot afford a lawyer? Free legal aid is available through the District Legal Services Authority (DLSA), Durg, at the District Court complex, or the national helpline 15100.',
    },
  },
  hi: {
    skip: 'मुख्य सामग्री पर जाएं',
    nav: { home: 'होम', situations: 'स्थितियां', articles: 'लेख', about: 'परिचय', contact: 'संपर्क' },
    langSwitch: 'English',
    langSwitchLabel: 'Read in English',
    call: 'कॉल',
    callNow: 'अभी कॉल करें',
    whatsapp: 'WhatsApp',
    whatsappConsult: 'WhatsApp पर परामर्श',
    shortAnswer: 'सीधा जवाब',
    next24: 'अगले 24 घंटे में क्या करें',
    lawTable: 'नया कानून और पुराना कानून',
    lawCols: ['विषय', 'नया कानून (1 जुलाई 2024 से)', 'पुराना कानून'],
    lawShort: ['नया कानून', 'पुराना कानून'],
    documents: 'दुर्ग कोर्ट के लिए ज़रूरी दस्तावेज़',
    process: 'जिला न्यायालय दुर्ग में प्रक्रिया कैसे चलती है',
    faqs: 'दुर्ग-भिलाई के लोग अक्सर पूछते हैं',
    related: 'इससे जुड़ी स्थितियां',
    onThisPage: 'इस पेज पर',
    updated: 'अंतिम समीक्षा',
    draftNote: 'यह गाइड अभी विस्तार से लिखी जा रही है। अपने मामले के लिए सीधे कॉल करें।',
    infoOnly: 'यह केवल सामान्य जानकारी है, कानूनी सलाह नहीं। हर मामला अपने तथ्यों पर निर्भर करता है।',
    form: {
      title: 'कॉल बैक के लिए अनुरोध',
      sub: 'अपना नाम और नंबर लिखें। WhatsApp पर आपका कॉल बैक अनुरोध तैयार होकर खुलेगा।',
      name: 'आपका नाम',
      phone: 'मोबाइल नंबर',
      phonePh: '10 अंकों का मोबाइल नंबर',
      submit: 'कॉल बैक मंगाएं',
      sending: 'भेजा जा रहा है…',
      ok: 'WhatsApp पर आपका अनुरोध खुल गया है, वहां भेजें दबाएं। कॉल बैक नंबर:',
      errName: 'अपना नाम लिखें।',
      errPhone: 'सही 10 अंकों का भारतीय मोबाइल नंबर लिखें।',
      fallback: 'WhatsApp नहीं खुला। नीचे दबाकर यही अनुरोध भेजें — आपका नाम और नंबर पहले से भरा है।',
      consent: 'आपका नंबर केवल इसी अनुरोध पर कॉल बैक के लिए उपयोग होगा।',
    },
    disclaimer: {
      title: 'अस्वीकरण (Disclaimer)',
      short: 'यह वेबसाइट सामान्य कानूनी जानकारी देती है। यह विज्ञापन या आग्रह नहीं है, और इसे पढ़ने से आप मुवक्किल नहीं बनते।',
      more: 'पूरा अस्वीकरण पढ़ें',
      body: [
        'बार काउंसिल ऑफ इंडिया के नियमों के अनुसार अधिवक्ता विज्ञापन या काम के लिए आग्रह नहीं कर सकते। यह वेबसाइट विज्ञापन या आग्रह नहीं है।',
        'आगे बढ़कर आप पुष्टि करते हैं कि आप स्वयं कानूनी जानकारी के लिए आए हैं, इस कार्यालय की ओर से आपसे कोई संपर्क या प्रलोभन नहीं दिया गया, और आप समझते हैं कि यहां दी गई सामग्री सामान्य जानकारी है, कानूनी सलाह नहीं।',
        'वेबसाइट पढ़ने या इसके माध्यम से संपर्क करने से अधिवक्ता-मुवक्किल संबंध नहीं बनता। अपने तथ्यों पर सलाह लिए बिना यहां की किसी बात पर कार्रवाई न करें।',
      ],
      agree: 'मैं सहमत हूं, आगे बढ़ें',
    },
    footer: {
      disclaimer: 'यह वेबसाइट केवल जानकारी के लिए है और बार काउंसिल ऑफ इंडिया नियमों के नियम 36 के तहत विज्ञापन या आग्रह नहीं है। सामग्री सामान्य है, कानूनी सलाह नहीं; इसे पढ़ने से अधिवक्ता-मुवक्किल संबंध नहीं बनता।',
      legalAid: 'वकील का खर्च नहीं उठा सकते? जिला न्यायालय परिसर में जिला विधिक सेवा प्राधिकरण (DLSA) दुर्ग से या राष्ट्रीय हेल्पलाइन 15100 पर निःशुल्क कानूनी सहायता मिलती है।',
    },
  },
} as const

export type UI = (typeof ui)['en']
