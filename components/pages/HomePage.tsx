import Link from 'next/link'
import { localePath, ui } from '@/lib/i18n'
import { site, telHref, waHref, type Lang } from '@/lib/site'
import { situationsMeta } from '@/data/situations/meta'
import { CallbackForm } from '../CallbackForm'
import { PhoneIcon, WhatsAppIcon } from '../Icons'
import { Emblem } from '../Emblem'
import { SituationIcon } from '../SituationIcon'
import { HeadlineRotator } from '../HeadlineRotator'

const copy = {
  en: {
    status: 'Arrest? Call any time',
    nameLine: 'Adv. Vinod Nirmal',
    courtLine: 'District Court Durg',
    h1Lead: 'Durg-Bhilai, urgent',
    h1Words: ['bail', 'anticipatory bail', 'bank unfreeze', 'notice replies', 'legal help'],
    h1Full: 'Urgent help in Durg & Bhilai for bail, anticipatory bail, frozen bank accounts, police notices and legal help',
    sub: 'Bail, police notice, frozen account. Talk to an advocate today.',
    callCta: 'Call',
    waCta: 'WhatsApp',
    facts: ['Chamber at Durg Court', 'High Court Bilaspur', 'Hindi and English'],
    cardHours: 'Mon–Sat, 10:30 AM – 5 PM at court',
    quickH: 'What has happened?',
    quick: [
      { slug: 'bail-after-fir-durg', t: 'Someone arrested', s: 'Bail after FIR' },
      { slug: 'anticipatory-bail-durg', t: 'Fear of arrest', s: 'Anticipatory bail' },
      { slug: 'bank-account-freeze-cyber-crime-durg', t: 'Bank account frozen', s: 'Cyber cell freeze' },
      { slug: 'court-notice-summon-durg', t: 'Police or court notice', s: 'BNSS 35 notice, summons' },
    ],
    lead: 'Arrest, a police notice, a frozen bank account, a cheque bounce notice — start with what is happening to you. Each guide below explains, in plain words, what the law says and what to do in the next 24 hours.',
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
    status: 'गिरफ्तारी? किसी भी समय कॉल करें',
    nameLine: 'अधि. विनोद निर्मल',
    courtLine: 'जिला न्यायालय दुर्ग',
    h1Lead: 'दुर्ग-भिलाई में तुरंत',
    h1Words: ['जमानत', 'अग्रिम जमानत', 'अकाउंट अनफ्रीज', 'नोटिस का जवाब', 'कानूनी मदद'],
    h1Full: 'दुर्ग-भिलाई में तुरंत जमानत, अग्रिम जमानत, बैंक अकाउंट अनफ्रीज, नोटिस का जवाब और कानूनी मदद',
    sub: 'जमानत, पुलिस नोटिस, फ्रीज बैंक अकाउंट। आज ही अधिवक्ता से बात करें।',
    callCta: 'कॉल',
    waCta: 'WhatsApp',
    facts: ['दुर्ग कोर्ट में चैंबर', 'हाईकोर्ट बिलासपुर', 'हिंदी और अंग्रेज़ी'],
    cardHours: 'सोम–शनि, सुबह 10:30 – शाम 5 बजे, कोर्ट में',
    quickH: 'क्या हुआ है?',
    quick: [
      { slug: 'bail-after-fir-durg', t: 'किसी की गिरफ्तारी हुई', s: 'FIR के बाद जमानत' },
      { slug: 'anticipatory-bail-durg', t: 'गिरफ्तारी का डर', s: 'अग्रिम जमानत' },
      { slug: 'bank-account-freeze-cyber-crime-durg', t: 'बैंक अकाउंट फ्रीज', s: 'साइबर सेल फ्रीज' },
      { slug: 'court-notice-summon-durg', t: 'पुलिस या कोर्ट नोटिस', s: 'BNSS 35 नोटिस, समन' },
    ],
    lead: 'गिरफ्तारी, पुलिस नोटिस, फ्रीज बैंक अकाउंट, चेक बाउंस नोटिस — जो आपके साथ हो रहा है, वहीं से शुरू करें। नीचे की हर गाइड आसान भाषा में बताती है कि कानून क्या कहता है और अगले 24 घंटे में क्या करना है।',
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
  const photo = site.photo as string

  return (
    <>
      {/* First screen: a full-bleed banner. One promise, two actions, three trust facts. */}
      <section className="banner-bg grain relative isolate overflow-hidden text-white">
        <div aria-hidden="true" className="banner-glow -z-10" />
        <Emblem variant="line" className="watermark pointer-events-none absolute -right-[48%] top-[2%] -z-10 h-[34rem] w-[34rem] text-white/[0.065] sm:-right-24 sm:top-[-10%] sm:h-[44rem] sm:w-[44rem]" />
        <div className="hero-fill wrap flex flex-col justify-between pb-[clamp(1.25rem,3svh,2.5rem)] pt-[clamp(1.5rem,5svh,4rem)]">
          <div className="my-auto grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_23rem]">
            <div className="max-w-2xl">
              <p style={{ ['--d' as string]: 0 }} className="rise inline-flex h-9 items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] pl-3 pr-3.5 text-[0.85rem] leading-none text-white/85">
                <span className="live-dot relative h-2 w-2 rounded-full bg-[#34d399]" aria-hidden="true" />
                {c.status}
              </p>

              <p style={{ ['--d' as string]: 1 }} className="rise mt-7 flex h-7 items-center gap-3 font-display text-[1.02rem] font-semibold leading-none text-calm-light">
                <span>{c.nameLine}</span>
                <span aria-hidden="true" className="h-4 w-px bg-white/30" />
                <span className="font-normal text-white/70">{c.courtLine}</span>
              </p>

              <h1 className="h1-display mt-3 font-display text-[clamp(2.05rem,9vw,4.5rem)] font-bold tracking-[-0.02em] text-white">
                <span className="sr-only">{c.h1Full}</span>
                <span aria-hidden="true" className="line-mask">
                  <span style={{ ['--d' as string]: 2 }} className="whitespace-nowrap">{c.h1Lead}</span>
                </span>
                <span aria-hidden="true" className="line-mask">
                  <span style={{ ['--d' as string]: 3 }}>
                    <HeadlineRotator words={c.h1Words} />
                  </span>
                </span>
              </h1>
              <p style={{ ['--d' as string]: 4 }} className="rise mt-5 max-w-[41rem] text-[1.08rem] leading-[1.7] text-white/75 sm:text-xl lg:text-lg xl:text-xl">{c.sub}</p>

              <div style={{ ['--d' as string]: 5 }} data-hero-cta className="rise mt-8 grid gap-3 sm:flex sm:flex-wrap">
                <a
                  href={telHref}
                  className="btn breathe press min-h-14 bg-brass px-7 text-[1.08rem] font-bold text-night shadow-[0_10px_30px_-10px_rgba(214,178,106,0.7)] hover:bg-brass-light"
                  data-cta="call-hero"
                >
                  <PhoneIcon />
                  {c.callCta} {site.phoneDisplay}
                </a>
                <a
                  href={waHref()}
                  target="_blank"
                  rel="noopener"
                  className="btn glass press min-h-14 px-7 text-[1.05rem] text-white hover:bg-white/15"
                  data-cta="wa-hero"
                >
                  <WhatsAppIcon className="h-5 w-5 text-[#34d399]" />
                  {c.waCta}
                </a>
              </div>
            </div>

            {/* Desktop: contact panel fills the right side of the banner */}
            <aside style={{ ['--d' as string]: 4 }} className="rise glass hidden rounded-2xl p-7 lg:block">
              {photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={photo} alt={site.name[lang]} width={96} height={96} className="h-24 w-24 rounded-full border-2 border-white/50 object-cover" />
              ) : (
                <Emblem className="h-20 w-20" animate />
              )}
              <p className="mt-5 font-display text-2xl font-bold text-white">{site.name[lang]}</p>
              <p className="mt-1 text-white/70">{site.chamber.line1[lang]}</p>
              <a href={telHref} className="mt-6 block font-display text-[2rem] font-bold tabular-nums tracking-tight text-white no-underline">
                {site.phoneDisplay}
              </a>
              <p className="mt-1 text-sm text-white/60">{c.cardHours}</p>
            </aside>
          </div>

          <ul style={{ ['--d' as string]: 7 }} className="rise mt-8 grid grid-cols-3 border-t border-white/12 pt-5 text-[0.8rem] leading-[1.45] text-white/70 sm:text-[0.95rem]">
            {c.facts.map((f, i) => (
              <li key={f} className={`min-h-[2.9em] pr-3 sm:min-h-0 ${i > 0 ? 'border-l border-white/12 pl-3' : ''}`}>
                {f}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* What has happened: four doors, each straight to its guide */}
      <section aria-labelledby="quick-h" className="relative bg-paper">
        <div className="wrap pb-2 pt-9 sm:pt-14">
          <h2 id="quick-h" data-reveal className="font-display text-[1.6rem] font-bold tracking-tight sm:text-3xl">{c.quickH}</h2>
          <ul className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {c.quick.map((q, qi) => (
              <li key={q.slug} data-reveal style={{ ['--d' as string]: qi }}>
                <Link
                  href={localePath(lang, `/situations/${q.slug}`)}
                  className="press lift group flex h-full flex-col rounded-2xl border border-line bg-white p-4 no-underline shadow-[0_1px_2px_rgba(7,20,43,0.04)] hover:border-calm-rule/70 sm:p-5"
                  data-cta="hero-situation"
                >
                  <span className="flex items-start justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-calm-wash text-calm">
                      <SituationIcon slug={q.slug} className="h-5 w-5" />
                    </span>
                    <svg aria-hidden="true" viewBox="0 0 20 20" className="card-chev mt-1 h-4 w-4 text-slate/60" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7.5 4.5L13 10l-5.5 5.5" /></svg>
                  </span>
                  <span className="mt-4 font-display text-[1.08rem] font-semibold leading-snug text-navy">{q.t}</span>
                  <span className="mt-1 text-[0.85rem] text-slate">{q.s}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Situation selector — the core of the site */}
      <section aria-labelledby="selector-h" data-reveal className="wrap py-10 sm:py-14">
        <h2 id="selector-h" className="h-section">{c.selectorH}</h2>
        <p className="prose-col mt-2 text-slate">{c.lead}</p>
        <ul className="mt-6 divide-y divide-line overflow-hidden rounded-lg border border-line bg-white">
          {situationsMeta.map((s) => (
            <li key={s.slug}>
              <Link
                href={localePath(lang, `/situations/${s.slug}`)}
                className="group grid grid-cols-[4px_1fr] gap-4 no-underline hover:bg-mist/60 focus-visible:bg-mist/60"
              >
                <span aria-hidden="true" className={s.urgency === 'urgent' ? 'bg-calm-rule' : 'bg-transparent'} />
                <span className="py-4 pr-4">
                  <span className="block text-[1.08rem] font-semibold text-navy group-hover:underline">{s.query[lang]}</span>
                  <span className="mt-0.5 block text-[0.93rem] text-slate">
                    {s.label[lang]}
                    {s.urgency === 'urgent' && <span className="ml-2 whitespace-nowrap font-medium text-calm">({c.urgent})</span>}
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
              <div key={it.h} data-reveal className="border-t-2 border-navy pt-4">
                <h3 className="text-lg font-semibold">{it.h}</h3>
                <p className="mt-2 text-[0.97rem] text-slate">{it.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process + checklist */}
      <section data-reveal className="wrap grid gap-12 py-10 sm:py-14 lg:grid-cols-2">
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
        <div aria-labelledby="bring-h" className="rounded-lg bg-calm-wash p-6">
          <h2 id="bring-h" className="h-section">{c.bringH}</h2>
          <ul className="mt-5 space-y-3">
            {c.bring.map((b) => (
              <li key={b} className="grid grid-cols-[1.25rem_1fr] gap-2">
                <span aria-hidden="true" className="mt-[0.55em] h-2.5 w-2.5 rounded-sm border-2 border-calm" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section data-reveal className="wrap pb-4">
        <CallbackForm lang={lang} id="home-callback" />
        <p className="mt-4 text-sm text-slate">{t.infoOnly}</p>
      </section>
    </>
  )
}
