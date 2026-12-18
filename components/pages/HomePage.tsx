import Link from 'next/link'
import { localePath, ui } from '@/lib/i18n'
import { site, telHref, waHref, type Lang } from '@/lib/site'
import { situationsMeta } from '@/data/situations/meta'
import { CallbackForm } from '../CallbackForm'
import { PhoneIcon, PinIcon, WhatsAppIcon } from '../Icons'

const copy = {
  en: {
    h1: 'Clear legal guidance for urgent matters in Durg & Bhilai',
    sub: 'दुर्ग और भिलाई में अर्जेंट कानूनी मामलों के लिए साफ़, सीधी जानकारी',
    lead: 'Arrest, a police notice, a frozen bank account, a cheque bounce notice — start with what is happening to you. Each guide below explains, in plain words, what the law says and what to do in the next 24 hours.',
    role: 'Advocate Vinod Nirmalkar, District Court Durg',
    heroLead: 'Someone arrested, a police notice, or your bank account frozen? Speak to an advocate today and know exactly what to do in the next 24 hours.',
    callCta: 'Call',
    waCta: 'WhatsApp your problem',
    reply: 'Talk in Hindi or English. Calls answered Mon–Sat; for an arrest, call any time.',
    quickH: 'Or tap what is happening to you',
    quick: [
      { slug: 'bail-after-fir-durg', t: 'Someone arrested' },
      { slug: 'anticipatory-bail-durg', t: 'Fear of arrest' },
      { slug: 'bank-account-freeze-cyber-crime-durg', t: 'Bank account frozen' },
      { slug: 'court-notice-summon-durg', t: 'Police / court notice' },
    ],
    selectorH: 'What situation are you facing right now?',
    urgent: 'Act within hours',
    allSituations: 'See all situations',
    trustH: 'Where the work happens',
    trust: [
      { h: 'District Court, Durg', p: 'Chamber in the District & Sessions Court complex near Patel Chowk. Matters before the Sessions Court, CJM, JMFC and Family Court, Durg.' },
      { h: 'High Court, Bilaspur', p: 'When a matter has to go to the Chhattisgarh High Court — bail, anticipatory bail, writs, quashing — it is coordinated with counsel at Bilaspur.' },
      { h: 'Durg and Bhilai area', p: 'Durg, Bhilai, Bhilai-3, Charoda, Risali, Kumhari, Patan, Dhamdha, Jamul and nearby police stations and courts.' },
    ],
    howH: 'How a consultation works',
    how: [
      { h: 'Call or WhatsApp', p: 'Tell briefly what happened and share a photo of the FIR, notice or bank message if you have it.' },
      { h: 'First guidance', p: 'You are told what is urgent, what can wait, and which documents to bring.' },
      { h: 'Meet at the chamber', p: 'Bring the documents to the chamber at District Court Durg. Options, likely timeline and fees are explained before any filing.' },
    ],
    bringH: 'What to bring for a consultation',
    bring: [
      'Aadhaar card and one more address proof',
      'FIR copy, police notice, court summons or legal notice — whatever you have received',
      'Bank statement or bank\'s message, if money or an account is involved',
      'Land records (B-1, khasra, registry), if it is a property matter',
      'Agreements, receipts, chats or photos that support your side',
      'A short written timeline: dates and what happened on each date',
    ],
  },
  hi: {
    h1: 'दुर्ग और भिलाई में अर्जेंट कानूनी मामलों के लिए साफ़ मार्गदर्शन',
    sub: 'Clear legal guidance for urgent matters in Durg & Bhilai',
    lead: 'गिरफ्तारी, पुलिस नोटिस, फ्रीज बैंक अकाउंट, चेक बाउंस नोटिस — जो आपके साथ हो रहा है, वहीं से शुरू करें। नीचे की हर गाइड आसान भाषा में बताती है कि कानून क्या कहता है और अगले 24 घंटे में क्या करना है।',
    role: 'अधिवक्ता विनोद निर्मलकर, जिला न्यायालय दुर्ग',
    heroLead: 'किसी की गिरफ्तारी हुई, पुलिस नोटिस आया, या बैंक अकाउंट फ्रीज हो गया? आज ही अधिवक्ता से बात करें और जानें कि अगले 24 घंटे में ठीक क्या करना है।',
    callCta: 'कॉल करें',
    waCta: 'WhatsApp पर अपनी समस्या भेजें',
    reply: 'हिंदी या अंग्रेज़ी में बात करें। सोम–शनि कॉल का जवाब; गिरफ्तारी हो तो किसी भी समय कॉल करें।',
    quickH: 'या जो आपके साथ हो रहा है, उस पर टैप करें',
    quick: [
      { slug: 'bail-after-fir-durg', t: 'किसी की गिरफ्तारी हुई' },
      { slug: 'anticipatory-bail-durg', t: 'गिरफ्तारी का डर' },
      { slug: 'bank-account-freeze-cyber-crime-durg', t: 'बैंक अकाउंट फ्रीज' },
      { slug: 'court-notice-summon-durg', t: 'पुलिस / कोर्ट नोटिस' },
    ],
    selectorH: 'आप अभी किस स्थिति का सामना कर रहे हैं?',
    urgent: 'घंटों में कदम ज़रूरी',
    allSituations: 'सभी स्थितियां देखें',
    trustH: 'काम कहां होता है',
    trust: [
      { h: 'जिला न्यायालय, दुर्ग', p: 'पटेल चौक के पास जिला एवं सत्र न्यायालय परिसर में चैंबर। सत्र न्यायालय, CJM, JMFC और कुटुंब न्यायालय, दुर्ग के मामले।' },
      { h: 'हाईकोर्ट, बिलासपुर', p: 'जब मामला छत्तीसगढ़ हाईकोर्ट जाना हो — जमानत, अग्रिम जमानत, रिट, केस रद्द कराना — तो बिलासपुर के अधिवक्ता से समन्वय किया जाता है।' },
      { h: 'दुर्ग और भिलाई क्षेत्र', p: 'दुर्ग, भिलाई, भिलाई-3, चरोदा, रिसाली, कुम्हारी, पाटन, धमधा, जामुल और आसपास के थाने व न्यायालय।' },
    ],
    howH: 'परामर्श कैसे होता है',
    how: [
      { h: 'कॉल या WhatsApp करें', p: 'संक्षेप में बताएं क्या हुआ, और FIR, नोटिस या बैंक मैसेज की फोटो हो तो भेजें।' },
      { h: 'पहला मार्गदर्शन', p: 'आपको बताया जाता है कि क्या अर्जेंट है, क्या रुक सकता है, और कौन से दस्तावेज़ लाने हैं।' },
      { h: 'चैंबर में मुलाकात', p: 'दस्तावेज़ लेकर जिला न्यायालय दुर्ग स्थित चैंबर आएं। कुछ भी दाखिल करने से पहले विकल्प, संभावित समय और फीस बताई जाती है।' },
    ],
    bringH: 'परामर्श के लिए क्या लाएं',
    bring: [
      'आधार कार्ड और एक और पते का प्रमाण',
      'FIR की कॉपी, पुलिस नोटिस, कोर्ट समन या लीगल नोटिस — जो भी मिला हो',
      'पैसे या खाते का मामला हो तो बैंक स्टेटमेंट या बैंक का मैसेज',
      'जमीन का मामला हो तो भू-अभिलेख (B-1, खसरा, रजिस्ट्री)',
      'आपके पक्ष के एग्रीमेंट, रसीदें, चैट या फोटो',
      'छोटी लिखित टाइमलाइन: तारीखें और हर तारीख को क्या हुआ',
    ],
  },
}

export function HomePage({ lang }: { lang: Lang }) {
  const c = copy[lang]
  const t = ui[lang]
  const other: Lang = lang === 'en' ? 'hi' : 'en'

  return (
    <>
      {/* Hero: first screen on a phone = who, what to do, two big buttons, four shortcuts */}
      <section className="relative overflow-hidden bg-navy text-white">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gold-rule" />
        <div className="wrap pb-8 pt-7 sm:pb-14 sm:pt-14">
          <div className="max-w-3xl">
            <p className="flex items-center gap-1.5 text-[0.9rem] text-white/75">
              <PinIcon className="h-4 w-4 shrink-0 text-gold-rule" />
              {c.role}
            </p>
            <h1 className="mt-3 text-[1.85rem] font-semibold leading-[1.2] tracking-tight text-white sm:text-5xl">{c.h1}</h1>
            <p lang={other} className="mt-2 text-[1rem] text-white/65 sm:text-lg">{c.sub}</p>
            <p className="mt-4 text-[1.05rem] leading-relaxed text-white/90 sm:text-lg">{c.heroLead}</p>

            <div className="mt-6 grid gap-3 sm:max-w-xl sm:grid-cols-2">
              <a href={telHref} className="btn min-h-14 bg-white text-[1.05rem] text-navy shadow-lg shadow-black/20 hover:bg-gold-wash" data-cta="call-hero">
                <PhoneIcon />
                {c.callCta} {site.phoneDisplay}
              </a>
              <a href={waHref()} target="_blank" rel="noopener" className="btn-wa min-h-14 text-[1.05rem] shadow-lg shadow-black/20" data-cta="wa-hero">
                <WhatsAppIcon />
                {c.waCta}
              </a>
            </div>
            <p className="mt-3 text-[0.88rem] text-white/65">{c.reply}</p>
          </div>

          <nav aria-labelledby="quick-h" className="mt-8 max-w-3xl">
            <h2 id="quick-h" className="text-[0.95rem] font-medium text-white/80">{c.quickH}</h2>
            <ul className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {c.quick.map((q) => (
                <li key={q.slug}>
                  <Link
                    href={localePath(lang, `/situations/${q.slug}`)}
                    className="flex h-full min-h-14 items-center rounded-md border border-white/20 bg-white/[0.07] px-3.5 py-3 text-[0.97rem] font-semibold leading-snug text-white no-underline hover:border-gold-rule hover:bg-white/[0.12]"
                    data-cta="hero-situation"
                  >
                    {q.t}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {/* Situation selector — the core of the site */}
      <section aria-labelledby="selector-h" className="wrap py-10 sm:py-14">
        <h2 id="selector-h" className="h-section">{c.selectorH}</h2>
        <p className="prose-col mt-2 text-slate">{c.lead}</p>
        <ul className="mt-6 divide-y divide-line overflow-hidden rounded-lg border border-line bg-white">
          {situationsMeta.map((s) => (
            <li key={s.slug}>
              <Link
                href={localePath(lang, `/situations/${s.slug}`)}
                className="group grid grid-cols-[4px_1fr] gap-4 no-underline hover:bg-mist/60 focus-visible:bg-mist/60"
              >
                <span aria-hidden="true" className={s.urgency === 'urgent' ? 'bg-gold-rule' : 'bg-transparent'} />
                <span className="py-4 pr-4">
                  <span className="block text-[1.08rem] font-semibold text-navy group-hover:underline">{s.query[lang]}</span>
                  <span className="mt-0.5 block text-[0.93rem] text-slate">
                    {s.label[lang]}
                    {s.urgency === 'urgent' && <span className="ml-2 whitespace-nowrap font-medium text-gold">({c.urgent})</span>}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-4">
          <Link href={localePath(lang, '/situations')} className="font-semibold text-navy">{c.allSituations}</Link>
        </p>
      </section>

      {/* Local trust strip */}
      <section aria-labelledby="trust-h" className="border-y border-line bg-white">
        <div className="wrap py-10 sm:py-14">
          <h2 id="trust-h" className="h-section">{c.trustH}</h2>
          <div className="mt-6 grid gap-8 md:grid-cols-3">
            {c.trust.map((it) => (
              <div key={it.h} className="border-t-2 border-navy pt-4">
                <h3 className="text-lg font-semibold">{it.h}</h3>
                <p className="mt-2 text-[0.97rem] text-slate">{it.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process + checklist */}
      <section className="wrap grid gap-12 py-10 sm:py-14 lg:grid-cols-2">
        <div aria-labelledby="how-h">
          <h2 id="how-h" className="h-section">{c.howH}</h2>
          <ol className="mt-6 space-y-6">
            {c.how.map((it, i) => (
              <li key={it.h} className="grid grid-cols-[2.25rem_1fr] gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy text-sm font-semibold text-white">{i + 1}</span>
                <div>
                  <h3 className="font-semibold">{it.h}</h3>
                  <p className="mt-1 text-[0.97rem] text-slate">{it.p}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div aria-labelledby="bring-h" className="rounded-lg bg-gold-wash p-6">
          <h2 id="bring-h" className="h-section">{c.bringH}</h2>
          <ul className="mt-5 space-y-3">
            {c.bring.map((b) => (
              <li key={b} className="grid grid-cols-[1.25rem_1fr] gap-2">
                <span aria-hidden="true" className="mt-[0.55em] h-2.5 w-2.5 rounded-sm border-2 border-gold" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap pb-4">
        <CallbackForm lang={lang} id="home-callback" />
        <p className="mt-4 text-sm text-slate">{t.infoOnly}</p>
      </section>
    </>
  )
}
