import { Fragment } from 'react'
import { localePath, ui } from '@/lib/i18n'
import { mapLink, officeMapLink, site, telHref, waHref, type Lang } from '@/lib/site'
import { abs, breadcrumbSchema, credentials, graph } from '@/lib/seo'
import { Breadcrumbs } from '../Breadcrumbs'
import { JsonLd } from '../JsonLd'
import { PhoneIcon, PinIcon, WhatsAppIcon } from '../Icons'

const copy = {
  en: {
    h1: 'Advocate Vinod Nirmal',
    role: 'Advocate, practising at the District & Sessions Court, Durg, Chhattisgarh',
    intro: [
      'Vinod Nirmal is an advocate practising at the District Court, Durg, and lives in the Durg-Bhilai area. Most matters handled from the chamber come from Durg, Bhilai and the surrounding blocks — people dealing with an arrest in the family, a police notice, a frozen bank account, a cheque bounce or a land record that has gone wrong.',
      'The approach is simple: explain the law in plain Hindi or English, tell you honestly what is urgent and what is not, give a realistic idea of the timeline, and explain the fees before anything is filed. No outcome is ever promised — every case depends on its facts and on the court.',
    ],
    practiceH: 'Areas of practice',
    courtsH: 'Courts',
    areasH: 'Areas covered',
    chamberH: 'Chamber, timings and directions',
    directions: 'The District & Sessions Court complex is near Patel Chowk, Durg. On reaching the court gate, call the number below and you will be guided to the chamber. From Bhilai, the court is reached via the GE Road towards Durg.',
    languagesH: 'Languages',
    languages: 'Hindi and English',
    qualH: 'Qualifications',
    enrolH: 'Enrolment',
    map: 'Open in Google Maps',
  },
  hi: {
    h1: 'अधिवक्ता विनोद निर्मल',
    role: 'अधिवक्ता, जिला एवं सत्र न्यायालय, दुर्ग, छत्तीसगढ़ में प्रैक्टिस',
    intro: [
      'विनोद निर्मल जिला न्यायालय, दुर्ग में प्रैक्टिस करने वाले अधिवक्ता हैं और दुर्ग-भिलाई क्षेत्र में रहते हैं। चैंबर में आने वाले अधिकतर मामले दुर्ग, भिलाई और आसपास के ब्लॉकों से होते हैं — परिवार में गिरफ्तारी, पुलिस नोटिस, फ्रीज बैंक अकाउंट, चेक बाउंस या गड़बड़ हुए भू-अभिलेख से जूझ रहे लोग।',
      'तरीका सीधा है: कानून को आसान हिंदी या अंग्रेज़ी में समझाना, ईमानदारी से बताना कि क्या अर्जेंट है और क्या नहीं, समय का यथार्थ अनुमान देना, और कुछ भी दाखिल करने से पहले फीस बताना। किसी नतीजे का वादा कभी नहीं किया जाता — हर मामला अपने तथ्यों और न्यायालय पर निर्भर है।',
    ],
    practiceH: 'प्रैक्टिस के क्षेत्र',
    courtsH: 'न्यायालय',
    areasH: 'सेवा क्षेत्र',
    chamberH: 'चैंबर, समय और रास्ता',
    directions: 'जिला एवं सत्र न्यायालय परिसर पटेल चौक, दुर्ग के पास है। कोर्ट गेट पर पहुंचकर नीचे दिए नंबर पर कॉल करें, आपको चैंबर तक का रास्ता बताया जाएगा। भिलाई से GE रोड होते हुए दुर्ग की ओर आएं।',
    languagesH: 'भाषाएं',
    languages: 'हिंदी और अंग्रेज़ी',
    qualH: 'योग्यता',
    enrolH: 'नामांकन',
    map: 'Google Maps में खोलें',
  },
}

export function AboutPage({ lang }: { lang: Lang }) {
  const c = copy[lang]
  const t = ui[lang]
  const crumbs = [
    { name: t.nav.home, href: localePath(lang, '/') },
    { name: t.nav.about, href: localePath(lang, '/about') },
  ]
  const qual = site.qualifications[lang]
  const photo = site.photo as string

  return (
    <div className="wrap py-6 sm:py-10">
      <JsonLd
        data={graph(
          breadcrumbSchema(crumbs.map((b) => ({ name: b.name, path: b.href }))),
          {
            '@type': 'ProfilePage',
            url: abs(localePath(lang, '/about')),
            inLanguage: lang === 'en' ? 'en-IN' : 'hi-IN',
            mainEntity: {
              '@type': 'Person',
              name: site.name.en,
              alternateName: site.name.hi,
              jobTitle: 'Advocate',
              worksFor: { '@id': `${site.url}/#attorney` },
              workLocation: { '@type': 'Place', name: 'District & Sessions Court, Durg, Chhattisgarh' },
              knowsLanguage: ['hi', 'en'],
              ...(photo ? { image: `${site.url}${photo}` } : {}),
              ...(site.profiles.length ? { sameAs: [...site.profiles] } : {}),
              ...credentials(),
            },
          },
        )}
      />
      <Breadcrumbs items={crumbs} />

      <header className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-7">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photo} alt={c.h1} width={560} height={560} fetchPriority="high" className="h-36 w-36 shrink-0 rounded-full border-4 border-white object-cover shadow-[0_0_0_1px_var(--color-line),0_12px_30px_-12px_rgba(16,27,51,.35)] sm:h-44 sm:w-44" />
        <div className="prose-col">
          <h1 className="text-[1.9rem] font-semibold tracking-tight sm:text-5xl">{c.h1}</h1>
          <p className="mt-2 text-lg text-slate">{c.role}</p>
          <p className="mt-3 text-[0.97rem] font-medium text-navy">
            {qual}
            {site.registrations.map((r) => (
              <span key={r.number} className="block sm:inline sm:before:mx-2 sm:before:text-line sm:before:content-['|']">{r[lang]} {r.number}</span>
            ))}
          </p>
        </div>
      </header>

      <div className="mt-8 grid gap-12 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="prose-col space-y-4">
          {c.intro.map((p) => <p key={p}>{p}</p>)}

          <h2 className="h-section pt-6">{c.practiceH}</h2>
          <ul className="list-disc space-y-1.5 pl-5 marker:text-calm-rule">
            {site.practiceAreas[lang].map((a) => <li key={a}>{a}</li>)}
          </ul>

          <h2 className="h-section pt-6">{c.courtsH}</h2>
          <ul className="list-disc space-y-1.5 pl-5 marker:text-calm-rule">
            {site.courts[lang].map((a) => <li key={a}>{a}</li>)}
          </ul>

          <h2 className="h-section pt-6">{c.areasH}</h2>
          <p>{site.areas[lang].join(', ')}</p>

          <dl className="grid gap-x-6 gap-y-3 pt-6 sm:grid-cols-[10rem_1fr]">
            <dt className="font-semibold text-navy">{c.languagesH}</dt>
            <dd>{c.languages}</dd>
            {qual && (<><dt className="font-semibold text-navy">{c.qualH}</dt><dd>{qual}</dd></>)}
            {site.registrations.map((r) => (<Fragment key={r.number}><dt className="font-semibold text-navy">{r[lang]}</dt><dd>{r.number}</dd></Fragment>))}
          </dl>
        </div>

        <aside aria-labelledby="chamber-h" className="h-fit rounded-lg border border-line bg-white p-6">
          <h2 className="text-lg font-semibold">{lang === 'en' ? 'Office' : 'कार्यालय'}</h2>
          <address className="mt-3 not-italic">
            {site.office.line1[lang]}
            <br />
            {site.office.area[lang]}, {site.office.postalCode}
          </address>
          <a href={officeMapLink} target="_blank" rel="noopener" className="mt-3 inline-flex items-center gap-1.5 font-semibold text-navy">
            <PinIcon className="h-4 w-4" />{lang === 'en' ? 'Office directions' : 'कार्यालय का रास्ता'}
          </a>
          <h2 id="chamber-h" className="mt-6 text-lg font-semibold">{c.chamberH}</h2>
          <address className="mt-3 not-italic">
            {site.chamber.line1[lang]}
            <br />
            {site.chamber.landmark[lang]}, {site.chamber.postalCode}
          </address>
          <div className="mt-4 space-y-1 text-[0.95rem]">
            <p>{site.hours.court[lang]}</p>
            <p>{site.hours.evening[lang]}</p>
            <p className="text-slate">{site.hours.note[lang]}</p>
          </div>
          <p className="mt-4 text-[0.95rem] text-slate">{c.directions}</p>
          <a href={mapLink} target="_blank" rel="noopener" className="mt-3 inline-flex items-center gap-1.5 font-semibold text-navy">
            <PinIcon className="h-4 w-4" />{c.map}
          </a>
          <div className="mt-5 grid gap-2">
            <a href={telHref} className="btn press bg-brass font-bold text-night hover:bg-brass-light"><PhoneIcon />{site.phoneDisplay}</a>
            <a href={waHref()} target="_blank" rel="noopener" className="btn-wa"><WhatsAppIcon />{t.whatsappConsult}</a>
          </div>
        </aside>
      </div>
    </div>
  )
}
