import { localePath, ui } from '@/lib/i18n'
import { mapLink, officeEmbedSrc, officeMapLink, site, telHref, waHref, type Lang } from '@/lib/site'
import { breadcrumbSchema, graph } from '@/lib/seo'
import { Breadcrumbs } from '../Breadcrumbs'
import { CallbackForm } from '../CallbackForm'
import { JsonLd } from '../JsonLd'
import { PhoneIcon, PinIcon, WhatsAppIcon } from '../Icons'

const copy = {
  en: {
    h1: 'Contact and emergency guide',
    lead: 'For an arrest or a police visit, call directly — do not wait for a form reply. For everything else, call, WhatsApp or leave your number.',
    beforeH: 'Before you call',
    before: [
      'Keep the FIR number, police station name and sections ready, or a photo of the notice / summons.',
      'For a bank freeze, keep the bank\'s message or letter and your account statement.',
      'Write down dates in order — when it started, when the notice came, the next court date.',
      'On WhatsApp, send photos of documents, not long voice notes. They can be read even during court hours.',
    ],
    urgentH: 'If someone has just been arrested',
    urgent: 'Call immediately with the police station name. The person must be produced before a magistrate within 24 hours, so the first hours matter.',
    helplinesH: 'Public helplines',
    helplines: [
      { n: '112', p: 'Police, fire and ambulance emergency' },
      { n: '1930', p: 'Report online / cyber financial fraud immediately' },
      { n: '181', p: 'Women\'s helpline' },
      { n: '15100', p: 'Free legal aid (NALSA / DLSA)' },
    ],
    officeH: 'Office',
    officeNote: 'Evening consultation at the office by prior call.',
    chamberH: 'Chamber at court',
    map: 'Directions on Google Maps',
    courtMap: 'Court location on Google Maps',
    mapTitle: 'Map showing the office of Advocate Vinod Nirmal, Dhanora, Durg',
  },
  hi: {
    h1: 'संपर्क और आपात मार्गदर्शन',
    lead: 'गिरफ्तारी या पुलिस के आने पर सीधे कॉल करें — फ़ॉर्म के जवाब का इंतज़ार न करें। बाकी मामलों में कॉल, WhatsApp करें या अपना नंबर छोड़ें।',
    beforeH: 'कॉल करने से पहले',
    before: [
      'FIR नंबर, थाने का नाम और धाराएं तैयार रखें, या नोटिस / समन की फोटो।',
      'बैंक फ्रीज में बैंक का मैसेज या पत्र और अपना अकाउंट स्टेटमेंट रखें।',
      'तारीखें क्रम से लिखें — कब शुरू हुआ, नोटिस कब आया, अगली कोर्ट तारीख।',
      'WhatsApp पर लंबे वॉइस नोट के बजाय दस्तावेज़ों की फोटो भेजें। ये कोर्ट समय में भी पढ़ी जा सकती हैं।',
    ],
    urgentH: 'अगर किसी की अभी गिरफ्तारी हुई है',
    urgent: 'थाने के नाम के साथ तुरंत कॉल करें। व्यक्ति को 24 घंटे में मजिस्ट्रेट के सामने पेश करना होता है, इसलिए पहले घंटे महत्वपूर्ण हैं।',
    helplinesH: 'सार्वजनिक हेल्पलाइन',
    helplines: [
      { n: '112', p: 'पुलिस, फायर और एम्बुलेंस आपातकाल' },
      { n: '1930', p: 'ऑनलाइन / साइबर वित्तीय फ्रॉड की तुरंत शिकायत' },
      { n: '181', p: 'महिला हेल्पलाइन' },
      { n: '15100', p: 'निःशुल्क कानूनी सहायता (NALSA / DLSA)' },
    ],
    officeH: 'कार्यालय',
    officeNote: 'कार्यालय में शाम को परामर्श, पहले फ़ोन करके।',
    chamberH: 'कोर्ट में चैंबर',
    map: 'Google Maps पर रास्ता देखें',
    courtMap: 'Google Maps पर कोर्ट की लोकेशन',
    mapTitle: 'अधिवक्ता विनोद निर्मल के कार्यालय, धनोरा, दुर्ग का नक्शा',
  },
}

export function ContactPage({ lang }: { lang: Lang }) {
  const c = copy[lang]
  const t = ui[lang]
  const crumbs = [
    { name: t.nav.home, href: localePath(lang, '/') },
    { name: t.nav.contact, href: localePath(lang, '/contact') },
  ]

  return (
    <div className="wrap py-6 sm:py-10">
      <JsonLd data={graph(breadcrumbSchema(crumbs.map((b) => ({ name: b.name, path: b.href }))))} />
      <Breadcrumbs items={crumbs} />

      <header className="prose-col mt-5">
        <h1 className="text-[1.9rem] font-semibold tracking-tight sm:text-5xl">{c.h1}</h1>
        <p className="mt-3 text-slate">{c.lead}</p>
      </header>

      <div className="mt-6 grid gap-3 sm:max-w-xl sm:grid-cols-2">
        <a href={telHref} className="btn breathe press bg-brass font-bold text-night hover:bg-brass-light" data-cta="call-contact"><PhoneIcon />{site.phoneDisplay}</a>
        <a href={waHref()} target="_blank" rel="noopener" className="btn-wa" data-cta="wa-contact"><WhatsAppIcon />{t.whatsappConsult}</a>
      </div>

      <section aria-labelledby="urgent-h" className="prose-col mt-8 border-l-4 border-calm-rule bg-white py-4 pl-5 pr-4">
        <h2 id="urgent-h" className="font-semibold">{c.urgentH}</h2>
        <p className="mt-1 text-slate">{c.urgent}</p>
      </section>

      <div className="mt-10 grid gap-12 lg:grid-cols-2">
        <div className="space-y-10">
          <CallbackForm lang={lang} id="contact-callback" />

          <section aria-labelledby="before-h">
            <h2 id="before-h" className="h-section">{c.beforeH}</h2>
            <ul className="mt-4 space-y-3">
              {c.before.map((b) => (
                <li key={b} className="grid grid-cols-[1.25rem_1fr] gap-2">
                  <span aria-hidden="true" className="mt-[0.55em] h-2.5 w-2.5 rounded-sm border-2 border-calm" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="help-h">
            <h2 id="help-h" className="h-section">{c.helplinesH}</h2>
            <ul className="mt-4 divide-y divide-line rounded-lg border border-line bg-white">
              {c.helplines.map((h) => (
                <li key={h.n} className="flex items-center gap-4 px-4 py-3">
                  <a href={`tel:${h.n}`} className="w-16 shrink-0 text-lg font-semibold text-navy">{h.n}</a>
                  <span className="text-[0.97rem] text-slate">{h.p}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="space-y-10">
          <section aria-labelledby="office-h">
            <h2 id="office-h" className="h-section">{c.officeH}</h2>
            <address className="mt-3 not-italic">
              <strong className="text-navy">{site.name[lang]}</strong>
              <br />
              {site.office.line1[lang]}
              <br />
              {site.office.area[lang]}, {lang === 'en' ? 'Chhattisgarh' : 'छत्तीसगढ़'} {site.office.postalCode}
              <br />
              <span className="text-slate">Plus code: {site.office.plusCode}</span>
            </address>
            <p className="mt-3 text-[0.95rem]">{c.officeNote}</p>
            <div className="mt-5 aspect-[4/3] overflow-hidden rounded-lg border border-line bg-mist">
              <iframe
                title={c.mapTitle}
                src={officeEmbedSrc}
                className="h-full w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <a href={officeMapLink} target="_blank" rel="noopener" className="mt-3 inline-flex items-center gap-1.5 font-semibold text-navy">
              <PinIcon className="h-4 w-4" />{c.map}
            </a>
          </section>

          <section aria-labelledby="chamber-h">
            <h2 id="chamber-h" className="h-section">{c.chamberH}</h2>
            <address className="mt-3 not-italic">
              {site.chamber.line1[lang]}
              <br />
              {site.chamber.landmark[lang]}, {lang === 'en' ? 'Chhattisgarh' : 'छत्तीसगढ़'} {site.chamber.postalCode}
            </address>
            <div className="mt-3 space-y-1 text-[0.95rem]">
              <p>{site.hours.court[lang]}</p>
              <p className="text-slate">{site.hours.note[lang]}</p>
            </div>
            <a href={mapLink} target="_blank" rel="noopener" className="mt-3 inline-flex items-center gap-1.5 font-semibold text-navy">
              <PinIcon className="h-4 w-4" />{c.courtMap}
            </a>
          </section>
        </div>
      </div>
    </div>
  )
}
