'use client';

import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Send } from 'lucide-react';
import { whatsappUrl } from '@/config/site';
import { localeInfo, type Locale } from '@/i18n/config';
import { useInLocale, useTx } from '@/i18n/client';
import { TOPICS, T } from '@/config/enquiry';
import type { Topic, Field, Answers } from '@/types/enquiry';
import {
  answerString,
  enquiryTopic,
  detailFieldsFor,
  missingEnquiryFields,
  enquiryLanguageOption,
  buildEnquiryMessage,
} from '@/lib/enquiry';
import { EnquiryField } from '@/components/enquiry/EnquiryField';
import { EnquiryTextField } from '@/components/enquiry/EnquiryTextField';

export function EnquiryForm({ locale, initialTopic }: { locale: Locale; initialTopic?: Topic }) {
  const tx = useTx();
  const t = useInLocale()(T);
  const L = (x: { en: string; tr: string }) => tx(x.en, x.tr);
  const [step, setStep] = useState(0);
  /* Visitors browsing in another language can pick it too; Elif replies in TR/EN or arranges support. */
  const ownLang = enquiryLanguageOption(locale);
  const langOpts = ownLang ? [{ ...ownLang, en: localeInfo[locale].name }, ...t.langs] : t.langs;
  const [a, setA] = useState<Answers>({ lang: locale, via: 'whatsapp', topic: initialTopic ?? '' });
  const [showErr, setShowErr] = useState(false);
  // Pre-select the topic when arriving from a treatment page (/contact?topic=veneers).
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('topic');
    if (q && TOPICS.some((x) => x.v === q)) setA((p) => ({ ...p, topic: q }));
  }, []);
  const set = (k: string, v: string | string[]) => setA((p) => ({ ...p, [k]: v }));
  const str = (key: string) => answerString(a, key);
  const topic = enquiryTopic(str('topic'));

  const detailFields = detailFieldsFor(topic, str('travel'));

  const missing = (step: number) => missingEnquiryFields(step, a, detailFields);
  const errs = showErr ? missing(step) : [];
  const bad = (k: string) => errs.includes(k);

  function next() {
    if (missing(step).length) {
      setShowErr(true);
      return;
    }
    setShowErr(false);
    setStep((s) => Math.min(3, s + 1));
  }
  function back() {
    setShowErr(false);
    setStep((s) => Math.max(0, s - 1));
  }

  const message = buildEnquiryMessage(a, locale);
  const href = whatsappUrl(locale, message);
  const renderField = (field: Field) => (
    <EnquiryField key={field.id} field={field} answers={a} invalid={bad(field.id)} onChange={set} />
  );
  const text = (
    key: string,
    label: string,
    options: { type?: string; auto?: string; req?: boolean } = {},
  ) => (
    <EnquiryTextField
      value={str(key)}
      label={label}
      invalid={bad(key)}
      options={options}
      onChange={(value) => set(key, value)}
    />
  );

  return (
    <div className="eq">
      <ol className="eq__steps" aria-label={tx('Steps', 'Adımlar')}>
        {t.steps.map((s, i) => (
          <li
            key={s}
            data-state={i < step ? 'done' : i === step ? 'now' : 'next'}
            aria-current={i === step ? 'step' : undefined}
          >
            <span>{i < step ? <Check size={14} /> : String(i + 1).padStart(2, '0')}</span>
            {s}
          </li>
        ))}
      </ol>
      <div className="eq__bar" aria-hidden="true">
        <i style={{ transform: `scaleX(${(step + 1) / 4})` }} />
      </div>

      <div className="eq__body">
        {step === 0 && (
          <div className="eq__grid">
            {text('first', t.first, { auto: 'given-name', req: true })}
            {text('last', t.last, { auto: 'family-name', req: true })}
            {text('phone', t.phone, { type: 'tel', auto: 'tel' })}
            {text('email', t.email, { type: 'email', auto: 'email' })}
            {text('country', t.country, { auto: 'country-name', req: true })}
            {text('city', t.city, { auto: 'address-level2' })}
            <div className="eq__wide">
              {renderField({ id: 'lang', kind: 'single', en: t.lang, tr: t.lang, opts: langOpts })}
            </div>
            <div className="eq__wide">
              {renderField({
                id: 'via',
                kind: 'single',
                en: t.contact,
                tr: t.contact,
                opts: t.via,
              })}
            </div>
            <div className="eq__wide">{text('time', t.time)}</div>
          </div>
        )}

        {step === 1 && (
          <fieldset className="eq__q" data-bad={bad('topic')}>
            <legend>
              {t.topicQ}
              <b aria-hidden="true"> *</b>
            </legend>
            <div className="eq__topics">
              {TOPICS.map((tp) => (
                <button
                  type="button"
                  key={tp.v}
                  data-on={topic === tp.v}
                  aria-pressed={topic === tp.v}
                  onClick={() => set('topic', tp.v)}
                >
                  <span>{L(tp)}</span>
                  {topic === tp.v && <Check size={16} />}
                </button>
              ))}
            </div>
            {topic === 'other' && (
              <div className="eq__other" data-bad={bad('otherTopic')}>
                {text('otherTopic', t.otherTopic, { req: true })}
              </div>
            )}
          </fieldset>
        )}

        {step === 2 && <div className="eq__list">{detailFields.map(renderField)}</div>}

        {step === 3 && (
          <div className="eq__final">
            <div className="eq__list">
              <label className="eq__field">
                <span>{t.message}</span>
                <textarea
                  className="eq__input"
                  rows={4}
                  value={str('message')}
                  onChange={(e) => set('message', e.target.value)}
                />
              </label>
              {renderField({
                id: 'heard',
                kind: 'single',
                en: t.heard,
                tr: t.heard,
                opts: t.heardOpts,
              })}
              <label className="eq__consent" data-bad={bad('consent')}>
                <input
                  type="checkbox"
                  checked={a.consent === 'yes'}
                  onChange={(e) => set('consent', e.target.checked ? 'yes' : '')}
                />
                <span>
                  {t.consent}{' '}
                  <a href={`/${locale}/privacy-policy`} target="_blank" rel="noreferrer">
                    {t.privacy}
                  </a>
                  .
                </span>
              </label>
            </div>
            <div className="eq__preview">
              <span className="kicker">
                <span>{t.preview}</span>
              </span>
              <pre>{message}</pre>
            </div>
          </div>
        )}
      </div>

      {errs.length > 0 && (
        <p className="eq__err" role="alert">
          {t.required}
        </p>
      )}

      <div className="eq__nav">
        {step > 0 ? (
          <button type="button" className="btn btn--ghost" onClick={back}>
            <ArrowLeft size={16} />
            <span>{t.back}</span>
          </button>
        ) : (
          <span />
        )}
        {step < 3 ? (
          <button type="button" className="btn btn--gold" onClick={next}>
            <span>{t.next}</span>
            <ArrowRight size={16} />
          </button>
        ) : (
          <a
            className="btn btn--wa wa-direct"
            href={href}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => {
              if (missing(3).length) {
                e.preventDefault();
                setShowErr(true);
              }
            }}
          >
            <Send size={16} />
            <span>{t.send}</span>
          </a>
        )}
      </div>
      <small className="notice eq__note">{t.note}</small>
    </div>
  );
}
