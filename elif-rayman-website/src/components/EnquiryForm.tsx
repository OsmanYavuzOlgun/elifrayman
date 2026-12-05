'use client';
import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Send } from 'lucide-react';
import { contactConfig } from '@/config/site';
import { localeInfo, type Locale } from '@/i18n/config';
import { useInLocale, useTx } from '@/i18n/client';

/**
 * Detailed, multi-step enquiry → a structured WhatsApp message.
 * Nothing is stored or sent to a server: "Send" opens WhatsApp with the text pre-filled
 * and the visitor sends it themselves (see the privacy notice).
 */

type Topic = 'smile-design' | 'dental-implants' | 'veneers' | 'preventive-care' | 'tourism' | 'other';
type Opt = { v: string; en: string; tr: string };
type Field =
  | { id: string; kind: 'single' | 'multi'; en: string; tr: string; opts: Opt[]; required?: boolean }
  | { id: string; kind: 'text'; en: string; tr: string; phEn?: string; phTr?: string; required?: boolean };

const o = (v: string, en: string, tr: string): Opt => ({ v, en, tr });
const YNU = [o('yes', 'Yes', 'Evet'), o('no', 'No', 'Hayır'), o('unsure', 'Not sure', 'Emin değilim')];

export const TOPICS: { v: Topic; en: string; tr: string }[] = [
  { v: 'smile-design', en: 'Smile design', tr: 'Gülüş tasarımı' },
  { v: 'dental-implants', en: 'Dental implants', tr: 'Diş implantları' },
  { v: 'veneers', en: 'Veneers', tr: 'Lamina veneer' },
  { v: 'preventive-care', en: 'Preventive care / check-up', tr: 'Koruyucu bakım / kontrol' },
  { v: 'tourism', en: 'Dental tourism (general)', tr: 'Sağlık turizmi (genel)' },
  { v: 'other', en: 'Something else — I’ll describe it', tr: 'Başka bir konu — kendim yazacağım' },
];

/** Questions that change with the chosen treatment. */
export const DETAILS: Record<Topic, Field[]> = {
  'smile-design': [
    { id: 'improve', kind: 'multi', en: 'What would you like to change?', tr: 'Neyi değiştirmek istersiniz?', required: true, opts: [
      o('colour', 'Colour / shade', 'Renk / ton'), o('shape', 'Shape or length', 'Şekil veya boy'), o('gaps', 'Gaps', 'Diş araları'),
      o('alignment', 'Alignment', 'Diş dizilimi'), o('gums', 'Gum line', 'Diş eti çizgisi'), o('worn', 'Worn or chipped teeth', 'Aşınmış / kırık dişler'), o('unsure', 'Not sure yet', 'Henüz emin değilim')] },
    { id: 'prev', kind: 'single', en: 'Have you had orthodontics, whitening or veneers before?', tr: 'Daha önce ortodonti, beyazlatma veya veneer yaptırdınız mı?', opts: YNU },
    { id: 'occasion', kind: 'text', en: 'Is there an occasion or date you have in mind?', tr: 'Aklınızda bir etkinlik veya tarih var mı?', phEn: 'e.g. wedding in June', phTr: 'örn. Haziran’da düğün' },
  ],
  'dental-implants': [
    { id: 'missing', kind: 'single', en: 'Roughly how many teeth are missing?', tr: 'Yaklaşık kaç diş eksik?', required: true, opts: [
      o('1', 'One', 'Bir'), o('2-3', '2–3', '2–3'), o('4+', '4 or more', '4 veya daha fazla'), o('jaw', 'Most / all of a jaw', 'Bir çenenin çoğu / tamamı'), o('unsure', 'Not sure', 'Emin değilim')] },
    { id: 'since', kind: 'single', en: 'How long have they been missing?', tr: 'Ne zamandır eksik?', opts: [
      o('<6m', 'Less than 6 months', '6 aydan az'), o('6-12m', '6–12 months', '6–12 ay'), o('1-3y', '1–3 years', '1–3 yıl'), o('3y+', 'More than 3 years', '3 yıldan fazla'), o('unsure', 'Not sure', 'Emin değilim')] },
    { id: 'denture', kind: 'single', en: 'Do you currently use a denture or bridge?', tr: 'Şu an protez veya köprü kullanıyor musunuz?', opts: YNU },
    { id: 'xray', kind: 'single', en: 'Do you have a recent dental X-ray or 3D scan (CBCT)?', tr: 'Yakın tarihli diş röntgeniniz veya 3D tomografiniz (CBCT) var mı?', opts: YNU },
    { id: 'smoke', kind: 'single', en: 'Do you smoke?', tr: 'Sigara kullanıyor musunuz?', opts: [o('no', 'No', 'Hayır'), o('yes', 'Yes', 'Evet'), o('skip', 'Prefer not to say', 'Belirtmek istemiyorum')] },
  ],
  veneers: [
    { id: 'count', kind: 'single', en: 'How many teeth are you thinking about?', tr: 'Kaç diş için düşünüyorsunuz?', required: true, opts: [
      o('1-2', '1–2', '1–2'), o('4-6', '4–6', '4–6'), o('8-10', '8–10', '8–10'), o('10+', 'More than 10', '10’dan fazla'), o('unsure', 'Not sure', 'Emin değilim')] },
    { id: 'material', kind: 'single', en: 'Material preference', tr: 'Malzeme tercihi', opts: [
      o('porcelain', 'Porcelain / laminate', 'Porselen / lamina'), o('composite', 'Composite', 'Kompozit'), o('advise', 'I’d like advice', 'Önerinizi almak isterim')] },
    { id: 'existing', kind: 'single', en: 'Do you already have veneers or crowns?', tr: 'Mevcut veneer veya kuronunuz var mı?', opts: YNU },
    { id: 'grind', kind: 'single', en: 'Do you clench or grind your teeth?', tr: 'Diş sıkma veya gıcırdatma alışkanlığınız var mı?', opts: YNU },
  ],
  'preventive-care': [
    { id: 'last', kind: 'single', en: 'When was your last dental check-up?', tr: 'Son diş kontrolünüz ne zamandı?', required: true, opts: [
      o('<6m', 'Within 6 months', '6 ay içinde'), o('6-12m', '6–12 months ago', '6–12 ay önce'), o('1-2y', '1–2 years ago', '1–2 yıl önce'), o('2y+', 'More than 2 years ago', '2 yıldan fazla')] },
    { id: 'concern', kind: 'multi', en: 'Anything you’ve noticed?', tr: 'Fark ettiğiniz bir şey var mı?', opts: [
      o('sensitivity', 'Sensitivity', 'Hassasiyet'), o('bleeding', 'Bleeding gums', 'Diş eti kanaması'), o('pain', 'Discomfort or pain', 'Rahatsızlık veya ağrı'),
      o('stains', 'Stains', 'Lekeler'), o('breath', 'Bad breath', 'Ağız kokusu'), o('none', 'Nothing in particular', 'Özel bir şey yok')] },
  ],
  tourism: [
    { id: 'interest', kind: 'multi', en: 'Which treatments are you curious about?', tr: 'Hangi tedavileri merak ediyorsunuz?', opts: [
      o('smile', 'Smile design', 'Gülüş tasarımı'), o('implants', 'Implants', 'İmplant'), o('veneers', 'Veneers', 'Veneer'), o('checkup', 'Check-up & cleaning', 'Kontrol ve temizlik'), o('unsure', 'Not sure yet', 'Henüz emin değilim')] },
  ],
  other: [
    { id: 'describe', kind: 'text', en: 'Please describe what you’d like to ask about', tr: 'Lütfen sormak istediğiniz konuyu yazın', phEn: 'A few words are enough', phTr: 'Birkaç kelime yeterli', required: true },
  ],
};

/** Asked for every topic. */
export const COMMON: Field[] = [
  { id: 'travel', kind: 'single', en: 'Will you travel to İstanbul for treatment?', tr: 'Tedavi için İstanbul’a seyahat edecek misiniz?', required: true, opts: [
    o('yes', 'Yes, from abroad or another city', 'Evet, yurt dışından veya başka bir şehirden'), o('local', 'No, I’m in İstanbul', 'Hayır, İstanbul’dayım'), o('unsure', 'Not sure yet', 'Henüz emin değilim')] },
  { id: 'timing', kind: 'single', en: 'When would you like to start?', tr: 'Ne zaman başlamak istersiniz?', opts: [
    o('asap', 'As soon as possible', 'Mümkün olan en kısa sürede'), o('1-3m', 'In 1–3 months', '1–3 ay içinde'), o('3-6m', 'In 3–6 months', '3–6 ay içinde'), o('research', 'Just researching', 'Şimdilik araştırıyorum')] },
];
export const TRAVEL: Field[] = [
  { id: 'dates', kind: 'text', en: 'Planned travel dates (approximate)', tr: 'Planlanan seyahat tarihleri (yaklaşık)', phEn: 'e.g. mid-March', phTr: 'örn. Mart ortası' },
  { id: 'stay', kind: 'single', en: 'How long could you stay?', tr: 'Ne kadar kalabilirsiniz?', opts: [
    o('<5', 'Less than 5 days', '5 günden az'), o('5-10', '5–10 days', '5–10 gün'), o('10-14', '10–14 days', '10–14 gün'), o('14+', 'More than 2 weeks', '2 haftadan fazla'), o('flex', 'Flexible', 'Esnek')] },
  { id: 'logistics', kind: 'single', en: 'Would information on accommodation or airport transfer help?', tr: 'Konaklama veya havalimanı transferi hakkında bilgi işinize yarar mı?', opts: [o('yes', 'Yes, please', 'Evet, lütfen'), o('no', 'No, thanks', 'Hayır, teşekkürler')] },
];

export const T = {
  en: {
    steps: ['About you', 'Topic', 'Details', 'Message'],
    first: 'First name', last: 'Last name', phone: 'Phone (optional)', email: 'Email (optional)', country: 'Country', city: 'City (optional)',
    lang: 'Preferred language', contact: 'Preferred way to reply', time: 'Best time to reach you (optional)',
    langs: [o('en', 'English', 'İngilizce'), o('tr', 'Turkish', 'Türkçe'), o('other', 'Other', 'Diğer')],
    via: [o('whatsapp', 'WhatsApp', 'WhatsApp'), o('phone', 'Phone call', 'Telefon'), o('email', 'Email', 'E-posta')],
    topicQ: 'What would you like to ask about?', otherTopic: 'Your topic',
    message: 'Anything else you’d like to add? (optional)', heard: 'How did you find us? (optional)',
    heardOpts: [o('google', 'Google', 'Google'), o('instagram', 'Instagram', 'Instagram'), o('referral', 'Recommendation', 'Tavsiye'), o('other', 'Other', 'Diğer')],
    consent: 'I agree that the details I provide — including information about my teeth and treatment interest, which may count as health data — are shared with Dt. Elif Rayman via WhatsApp (Meta, servers may be abroad) to answer my enquiry, as described in the',
    privacy: 'privacy notice', back: 'Back', next: 'Continue', send: 'Send on WhatsApp',
    preview: 'Your message preview', required: 'Please fill in the highlighted fields.', note: 'Nothing is saved on this website — WhatsApp opens with your message ready, and you send it.',
    hello: 'Hello Dt. Elif Rayman, I’m writing from your website.', secPersonal: 'PERSONAL DETAILS', secTopic: 'TOPIC', secDetails: 'DETAILS', secTravel: 'TRAVEL', secMsg: 'MESSAGE',
    name: 'Name', loc: 'Location', reply: 'Reply via', bestTime: 'Best time', heardLbl: 'Found via',
  },
  tr: {
    steps: ['Sizi tanıyalım', 'Konu', 'Detaylar', 'Mesaj'],
    first: 'Ad', last: 'Soyad', phone: 'Telefon (isteğe bağlı)', email: 'E-posta (isteğe bağlı)', country: 'Ülke', city: 'Şehir (isteğe bağlı)',
    lang: 'Tercih ettiğiniz dil', contact: 'Size nasıl dönelim?', time: 'Size ulaşmak için uygun zaman (isteğe bağlı)',
    langs: [o('tr', 'Turkish', 'Türkçe'), o('en', 'English', 'İngilizce'), o('other', 'Other', 'Diğer')],
    via: [o('whatsapp', 'WhatsApp', 'WhatsApp'), o('phone', 'Phone call', 'Telefon'), o('email', 'Email', 'E-posta')],
    topicQ: 'Hangi konuda bilgi almak istersiniz?', otherTopic: 'Konunuz',
    message: 'Eklemek istediğiniz başka bir şey var mı? (isteğe bağlı)', heard: 'Bizi nereden buldunuz? (isteğe bağlı)',
    heardOpts: [o('google', 'Google', 'Google'), o('instagram', 'Instagram', 'Instagram'), o('referral', 'Recommendation', 'Tavsiye'), o('other', 'Other', 'Diğer')],
    consent: 'Dişlerim ve ilgilendiğim tedaviyle ilgili, sağlık verisi niteliği taşıyabilecek bilgiler dahil paylaştığım bilgilerin, talebimin yanıtlanması amacıyla WhatsApp (Meta; sunucuları yurt dışında olabilir) üzerinden Dt. Elif Rayman’a iletilmesine açık rıza veriyorum. Ayrıntılar:',
    privacy: 'aydınlatma metni', back: 'Geri', next: 'Devam', send: 'WhatsApp’tan gönder',
    preview: 'Mesaj önizlemesi', required: 'Lütfen işaretli alanları doldurun.', note: 'Bu sitede hiçbir bilgi kaydedilmez — WhatsApp mesajınız hazır şekilde açılır, gönderen sizsiniz.',
    hello: 'Merhaba Dt. Elif Rayman, web sitenizden yazıyorum.', secPersonal: 'KİŞİSEL BİLGİLER', secTopic: 'KONU', secDetails: 'DETAYLAR', secTravel: 'SEYAHAT', secMsg: 'MESAJ',
    name: 'Ad Soyad', loc: 'Konum', reply: 'Dönüş tercihi', bestTime: 'Uygun zaman', heardLbl: 'Bizi buldu',
  },
};

type Answers = Record<string, string | string[]>;

export function EnquiryForm({ locale, initialTopic }: { locale: Locale; initialTopic?: Topic }) {
  const tx = useTx();
  const t = useInLocale()(T);
  const L = (x: { en: string; tr: string }) => tx(x.en, x.tr);
  /* The WhatsApp message itself is written in Turkish or English, the languages Dt. Elif Rayman replies in. */
  const M = locale === 'tr' ? T.tr : T.en;
  const LM = (x: { en: string; tr: string }) => (locale === 'tr' ? x.tr : x.en);
  const [step, setStep] = useState(0);
  /* Visitors browsing in another language can pick it too; Elif replies in TR/EN or arranges support. */
  const ownLang = locale === 'en' || locale === 'tr' ? null : o(locale, `${localeInfo[locale].english} (${localeInfo[locale].name})`, localeInfo[locale].english);
  const langOpts = ownLang ? [{ ...ownLang, en: localeInfo[locale].name }, ...t.langs] : t.langs;
  const [a, setA] = useState<Answers>({ lang: locale, via: 'whatsapp', topic: initialTopic ?? '' });
  const [showErr, setShowErr] = useState(false);
  // Pre-select the topic when arriving from a treatment page (/contact?topic=veneers).
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('topic');
    if (q && TOPICS.some((x) => x.v === q)) setA((p) => ({ ...p, topic: q }));
  }, []);
  const set = (k: string, v: string | string[]) => setA((p) => ({ ...p, [k]: v }));
  const str = (k: string) => (typeof a[k] === 'string' ? (a[k] as string) : '');
  const arr = (k: string) => (Array.isArray(a[k]) ? (a[k] as string[]) : []);
  const topic = str('topic') as Topic | '';

  const detailFields = useMemo(() => [...(topic ? DETAILS[topic] : []), ...COMMON, ...(str('travel') === 'yes' ? TRAVEL : [])], [topic, a.travel]); // eslint-disable-line react-hooks/exhaustive-deps

  const missing = (s: number): string[] => {
    if (s === 0) return ['first', 'last', 'country'].filter((k) => !str(k).trim());
    if (s === 1) return !topic ? ['topic'] : topic === 'other' && !str('otherTopic').trim() ? ['otherTopic'] : [];
    if (s === 2) return detailFields.filter((f) => f.required && (f.kind === 'multi' ? arr(f.id).length === 0 : !str(f.id).trim())).map((f) => f.id);
    if (s === 3) return a.consent === 'yes' ? [] : ['consent'];
    return [];
  };
  const errs = showErr ? missing(step) : [];
  const bad = (k: string) => errs.includes(k);

  function next() { if (missing(step).length) { setShowErr(true); return; } setShowErr(false); setStep((s) => Math.min(3, s + 1)); }
  function back() { setShowErr(false); setStep((s) => Math.max(0, s - 1)); }

  const label = (f: Field, v: string) => { const op = 'opts' in f ? f.opts.find((x) => x.v === v) : undefined; return op ? L(op) : v; };
  const val = (f: Field) => f.kind === 'multi' ? arr(f.id).map((v) => label(f, v)).join(', ') : f.kind === 'single' ? label(f, str(f.id)) : str(f.id).trim();
  const optLabel = (list: Opt[], v: string) => { const x = list.find((y) => y.v === v); return x ? L(x) : v; };

  const labelM = (f: Field, v: string) => { const op = 'opts' in f ? f.opts.find((x) => x.v === v) : undefined; return op ? LM(op) : v; };
  const valM = (f: Field) => f.kind === 'multi' ? arr(f.id).map((v) => labelM(f, v)).join(', ') : f.kind === 'single' ? labelM(f, str(f.id)) : str(f.id).trim();
  const optLabelM = (list: Opt[], v: string) => { const x = list.find((y) => y.v === v); return x ? LM(x) : v; };

  const message = useMemo(() => {
    const lines: string[] = [M.hello, ''];
    lines.push(`*${M.secPersonal}*`);
    lines.push(`• ${M.name}: ${[str('first'), str('last')].map((s) => s.trim()).filter(Boolean).join(' ')}`);
    const loc = [str('city').trim(), str('country').trim()].filter(Boolean).join(', ');
    if (loc) lines.push(`• ${M.loc}: ${loc}`);
    if (str('phone').trim()) lines.push(`• ${M.phone.replace(/ \(.*\)/, '')}: ${str('phone').trim()}`);
    if (str('email').trim()) lines.push(`• ${M.email.replace(/ \(.*\)/, '')}: ${str('email').trim()}`);
    lines.push(`• ${M.lang}: ${optLabelM(ownLang ? [ownLang, ...M.langs] : M.langs, str('lang'))}`);
    lines.push(`• ${M.reply}: ${optLabelM(M.via, str('via'))}`);
    if (str('time').trim()) lines.push(`• ${M.bestTime}: ${str('time').trim()}`);
    if (topic) {
      lines.push('', `*${M.secTopic}*`);
      const tp = TOPICS.find((x) => x.v === topic)!;
      lines.push(`• ${topic === 'other' ? str('otherTopic').trim() : LM(tp)}`);
      const det = [...DETAILS[topic], ...COMMON].filter((f) => valM(f));
      if (det.length) { lines.push('', `*${M.secDetails}*`); det.forEach((f) => lines.push(`• ${LM(f)} ${valM(f)}`)); }
      if (str('travel') === 'yes') {
        const tv = TRAVEL.filter((f) => valM(f));
        if (tv.length) { lines.push('', `*${M.secTravel}*`); tv.forEach((f) => lines.push(`• ${LM(f)} ${valM(f)}`)); }
      }
    }
    if (str('heard')) lines.push(`• ${M.heardLbl}: ${optLabelM(M.heardOpts, str('heard'))}`);
    if (str('message').trim()) lines.push('', `*${M.secMsg}*`, str('message').trim());
    return lines.join('\n');
  }, [a, locale]); // eslint-disable-line react-hooks/exhaustive-deps

  const href = `https://wa.me/${contactConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;

  const renderField = (f: Field) => (
    <fieldset key={f.id} className="eq__q" data-bad={bad(f.id)}>
      <legend>{L(f)}{f.required && <b aria-hidden="true"> *</b>}</legend>
      {f.kind === 'text' ? (
        <input className="eq__input" value={str(f.id)} onChange={(e) => set(f.id, e.target.value)} placeholder={f.phEn ? tx(f.phEn, f.phTr) : undefined} aria-label={L(f)} />
      ) : (
        <div className="eq__chips">
          {f.opts.map((op) => {
            const on = f.kind === 'multi' ? arr(f.id).includes(op.v) : str(f.id) === op.v;
            return (
              <button type="button" key={op.v} data-on={on} aria-pressed={on}
                onClick={() => f.kind === 'multi' ? set(f.id, on ? arr(f.id).filter((x) => x !== op.v) : [...arr(f.id), op.v]) : set(f.id, op.v)}>
                {on && <Check size={14} />}{L(op)}
              </button>
            );
          })}
        </div>
      )}
    </fieldset>
  );

  const text = (k: string, lbl: string, opts: { type?: string; auto?: string; req?: boolean } = {}) => (
    <label className="eq__field" data-bad={bad(k)}>
      <span>{lbl}{opts.req && <b aria-hidden="true"> *</b>}</span>
      <input className="eq__input" type={opts.type ?? 'text'} autoComplete={opts.auto} value={str(k)} onChange={(e) => set(k, e.target.value)} required={opts.req} />
    </label>
  );

  return (
    <div className="eq">
      <ol className="eq__steps" aria-label={tx('Steps', 'Adımlar')}>
        {t.steps.map((s, i) => (
          <li key={s} data-state={i < step ? 'done' : i === step ? 'now' : 'next'} aria-current={i === step ? 'step' : undefined}>
            <span>{i < step ? <Check size={14} /> : String(i + 1).padStart(2, '0')}</span>{s}
          </li>
        ))}
      </ol>
      <div className="eq__bar" aria-hidden="true"><i style={{ transform: `scaleX(${(step + 1) / 4})` }} /></div>

      <div className="eq__body">
        {step === 0 && (
          <div className="eq__grid">
            {text('first', t.first, { auto: 'given-name', req: true })}
            {text('last', t.last, { auto: 'family-name', req: true })}
            {text('phone', t.phone, { type: 'tel', auto: 'tel' })}
            {text('email', t.email, { type: 'email', auto: 'email' })}
            {text('country', t.country, { auto: 'country-name', req: true })}
            {text('city', t.city, { auto: 'address-level2' })}
            <div className="eq__wide">{renderField({ id: 'lang', kind: 'single', en: t.lang, tr: t.lang, opts: langOpts })}</div>
            <div className="eq__wide">{renderField({ id: 'via', kind: 'single', en: t.contact, tr: t.contact, opts: t.via })}</div>
            <div className="eq__wide">{text('time', t.time)}</div>
          </div>
        )}

        {step === 1 && (
          <fieldset className="eq__q" data-bad={bad('topic')}>
            <legend>{t.topicQ}<b aria-hidden="true"> *</b></legend>
            <div className="eq__topics">
              {TOPICS.map((tp) => (
                <button type="button" key={tp.v} data-on={topic === tp.v} aria-pressed={topic === tp.v} onClick={() => set('topic', tp.v)}>
                  <span>{L(tp)}</span>{topic === tp.v && <Check size={16} />}
                </button>
              ))}
            </div>
            {topic === 'other' && <div className="eq__other" data-bad={bad('otherTopic')}>{text('otherTopic', t.otherTopic, { req: true })}</div>}
          </fieldset>
        )}

        {step === 2 && <div className="eq__list">{detailFields.map(renderField)}</div>}

        {step === 3 && (
          <div className="eq__final">
            <div className="eq__list">
              <label className="eq__field">
                <span>{t.message}</span>
                <textarea className="eq__input" rows={4} value={str('message')} onChange={(e) => set('message', e.target.value)} />
              </label>
              {renderField({ id: 'heard', kind: 'single', en: t.heard, tr: t.heard, opts: t.heardOpts })}
              <label className="eq__consent" data-bad={bad('consent')}>
                <input type="checkbox" checked={a.consent === 'yes'} onChange={(e) => set('consent', e.target.checked ? 'yes' : '')} />
                <span>{t.consent} <a href={`/${locale}/privacy-policy`} target="_blank" rel="noreferrer">{t.privacy}</a>.</span>
              </label>
            </div>
            <div className="eq__preview">
              <span className="kicker"><span>{t.preview}</span></span>
              <pre>{message}</pre>
            </div>
          </div>
        )}
      </div>

      {errs.length > 0 && <p className="eq__err" role="alert">{t.required}</p>}

      <div className="eq__nav">
        {step > 0 ? <button type="button" className="btn btn--ghost" onClick={back}><ArrowLeft size={16} /><span>{t.back}</span></button> : <span />}
        {step < 3 ? (
          <button type="button" className="btn btn--gold" onClick={next}><span>{t.next}</span><ArrowRight size={16} /></button>
        ) : (
          <a className="btn btn--wa wa-direct" href={href} target="_blank" rel="noreferrer"
            onClick={(e) => { if (missing(3).length) { e.preventDefault(); setShowErr(true); } }}>
            <Send size={16} /><span>{t.send}</span>
          </a>
        )}
      </div>
      <small className="notice eq__note">{t.note}</small>
    </div>
  );
}
