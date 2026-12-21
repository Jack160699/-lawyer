/**
 * SINGLE SOURCE OF TRUTH for the advocate's details.
 * Fill every field marked TODO before going live. Empty optional fields are simply not rendered,
 * so nothing unverified ever appears on the public site.
 */
export const site = {
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://durglawyer.in').replace(/\/$/, ''),

  name: { en: 'Advocate Vinod Nirmal', hi: 'अधिवक्ता विनोद निर्मल' },
  shortName: { en: 'Adv. Vinod Nirmal', hi: 'अधि. विनोद निर्मल' },

  phone: '918817338008',
  whatsapp: '918817338008',
  phoneDisplay: '+91 88173 38008',

  // Optional — rendered only when filled. BCI Rule 36 permits name, address, contact,
  // enrolment number, qualifications and areas of practice on an advocate's website.
  registrations: [
    { en: 'High Court registration no.', hi: 'उच्च न्यायालय पंजीयन क्र.', number: '1175/2004' },
    { en: 'District Court registration no.', hi: 'जिला न्यायालय पंजीयन क्र.', number: '1609/2005' },
  ],
  qualifications: { en: 'B.A., LL.B.', hi: 'बी.ए., एलएल.बी.' },
  email: '',
  barCouncil: { en: 'State Bar Council of Chhattisgarh', hi: 'छत्तीसगढ़ राज्य अधिवक्ता परिषद' },
  // Public profile URLs (Google Business Profile, legal directories, bar listing). Added to structured
  // data as sameAs so Google connects them to this website. Only add verified, live profiles.
  profiles: [] as string[],
  // Portrait (square, 560x560) used on the About page and in structured data.
  photo: '/advocate-vinod-nirmal.jpg',

  // Office (Google Maps listing). Keep this name/address identical to the Google Business Profile.
  office: {
    line1: { en: 'Advocate Vinod Nirmal House', hi: 'एडवोकेट विनोद निर्मल हाउस' },
    area: { en: 'Dhanora, Durg', hi: 'धनोरा, दुर्ग' },
    locality: 'Dhanora',
    postalCode: '491001',
    plusCode: '48XG+FQG',
    lat: 21.1486875,
    lng: 81.3269531,
    mapUrl: 'https://maps.app.goo.gl/NNDrDCavcxp89Xeg7',
    cid: '7517410601238673624',
  },

  chamber: {
    // TODO: exact chamber / seat number inside the court complex
    line1: { en: 'Advocate Chamber, District & Sessions Court Complex', hi: 'अधिवक्ता चैंबर, जिला एवं सत्र न्यायालय परिसर' },
    landmark: { en: 'Near Patel Chowk, Durg', hi: 'पटेल चौक के पास, दुर्ग' },
    city: 'Durg',
    region: 'Chhattisgarh',
    postalCode: '491001',
    country: 'IN',
    mapQuery: 'District and Sessions Court Durg Chhattisgarh',
  },

  // Court days are Monday–Saturday except court holidays; adjust to the advocate's real hours.
  hours: {
    court: { en: 'Mon – Sat, 10:30 AM – 5:00 PM (at court)', hi: 'सोम – शनि, सुबह 10:30 – शाम 5:00 (कोर्ट में)' },
    evening: { en: 'Evening consultation by prior call', hi: 'शाम को पहले फ़ोन करके परामर्श' },
    note: { en: 'Closed on Sundays and court holidays. For an arrest, call at any time.', hi: 'रविवार और कोर्ट अवकाश पर बंद। गिरफ्तारी के मामले में किसी भी समय कॉल करें।' },
    schema: [{ days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '10:30', closes: '17:00' }],
  },

  areas: {
    en: ['Durg', 'Bhilai', 'Supela', 'Sector-6 / Civic Centre', 'Chhawni', 'Bhilai-3 / Charoda', 'Risali', 'Kumhari', 'Jamul', 'Patan', 'Dhamdha', 'Ahiwara', 'Utai'],
    hi: ['दुर्ग', 'भिलाई', 'सुपेला', 'सेक्टर-6 / सिविक सेंटर', 'छावनी', 'भिलाई-3 / चरोदा', 'रिसाली', 'कुम्हारी', 'जामुल', 'पाटन', 'धमधा', 'अहिवारा', 'उतई'],
  },

  courts: {
    en: ['District & Sessions Court, Durg', 'Chief Judicial Magistrate (CJM) Court, Durg', 'JMFC Courts, Durg', 'Family Court, Durg', 'Revenue courts — Tehsil & SDM, Durg district', 'Chhattisgarh High Court, Bilaspur (coordination)'],
    hi: ['जिला एवं सत्र न्यायालय, दुर्ग', 'मुख्य न्यायिक मजिस्ट्रेट (CJM) न्यायालय, दुर्ग', 'न्यायिक मजिस्ट्रेट (JMFC) न्यायालय, दुर्ग', 'कुटुंब न्यायालय, दुर्ग', 'राजस्व न्यायालय — तहसील व SDM, दुर्ग जिला', 'छत्तीसगढ़ उच्च न्यायालय, बिलासपुर (समन्वय)'],
  },

  practiceAreas: {
    en: ['Bail and anticipatory bail', 'Criminal trials and defence', 'Cyber fraud and bank account freeze matters', 'Cheque bounce (NI Act 138)', 'Land, mutation and partition matters', 'Matrimonial and domestic disputes'],
    hi: ['जमानत और अग्रिम जमानत', 'आपराधिक मुकदमे और बचाव', 'साइबर फ्रॉड और बैंक अकाउंट फ्रीज मामले', 'चेक बाउंस (NI एक्ट 138)', 'जमीन, नामांतरण और बंटवारा मामले', 'वैवाहिक और पारिवारिक विवाद'],
  },

  lastReviewed: '2026-12-19',
} as const

export type Lang = 'en' | 'hi'
export type L = { en: string; hi: string }

export const telHref = `tel:+${site.phone}`
export const mapEmbedSrc = `https://www.google.com/maps?q=${encodeURIComponent(site.chamber.mapQuery)}&output=embed`
export const officeMapLink = `https://www.google.com/maps?cid=${site.office.cid}`
export const officeEmbedSrc = `https://www.google.com/maps?q=${site.office.lat},${site.office.lng}&z=17&output=embed`
export const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.chamber.mapQuery)}`

export function waHref(topic?: string, extra?: string) {
  const msg = `Namaste Vinod sir, mujhe ${topic || 'ek legal matter'} ke baare mein legal guidance chahiye.${extra ? `\n${extra}` : ''}`
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`
}
