'use client';

import { MessageCircle, Phone, Mail, Send, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { contactConfig } from '@/config/site';
import type { Locale } from '@/i18n/config';
import { copy } from '@/lib/copy';
import { useCopy, useTx } from '@/i18n/client';
import { WA_OPEN } from '@/lib/events';
import { topicWhatsAppMessage, whatsappUrl } from '@/lib/whatsapp';

/** Any component can open the composer with: window.dispatchEvent(new Event('wa:open')) */

/**
 * WhatsApp composer: pick a topic, adjust the pre-written message, send.
 * Every wa.me link on the page opens this instead of jumping straight to WhatsApp
 * (without JS those links still work as plain links).
 */
export function ContactWidget({ locale }: { locale: Locale }) {
  const c = useCopy();
  const tx = useTx();
  const [open, setOpen] = useState(false);
  const general = tx('General enquiry', 'Genel bilgi');
  // Chip labels follow the page language; the pre-written message goes out in Turkish or English,
  // the languages Dt. Elif Rayman replies in (visitors can still edit it freely).
  const topics = useMemo(
    () => [
      { label: general, en: '', tr: '' },
      ...c.treatments.list.map((t) => ({
        label: t.title,
        en: copy.en.treatments.list.find((item) => item.id === t.id)?.title ?? t.title,
        tr: copy.tr.treatments.list.find((item) => item.id === t.id)?.title ?? t.title,
      })),
      { label: c.nav.tourism, en: copy.en.nav.tourism, tr: copy.tr.nav.tourism },
    ],
    [c, general],
  );
  const template = (label: string) =>
    topicWhatsAppMessage(
      locale,
      topics.find((topic) => topic.label === label),
    );
  const [topic, setTopic] = useState(general);
  const [message, setMessage] = useState(() => template(general));
  const [name, setName] = useState('');
  const area = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const show = () => setOpen(true);
    const intercept = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="https://wa.me/"]');
      if (!a || a.closest('.wa') || a.classList.contains('wa-direct')) return;
      e.preventDefault();
      window.dispatchEvent(new Event(WA_OPEN));
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener(WA_OPEN, show);
    document.addEventListener('click', intercept);
    window.addEventListener('keydown', esc);
    return () => {
      window.removeEventListener(WA_OPEN, show);
      document.removeEventListener('click', intercept);
      window.removeEventListener('keydown', esc);
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('wa-open', open);
    if (open) setTimeout(() => area.current?.focus({ preventScroll: true }), 350);
  }, [open]);

  function pick(t: string) {
    setTopic(t);
    setMessage(template(t));
  }

  const text = name.trim() ? `${message.trim()}\n\n— ${name.trim()}` : message.trim();
  const href = whatsappUrl(locale, text);

  return (
    <>
      <div className="wa__scrim" onClick={() => setOpen(false)} aria-hidden="true" />
      <div className="wa" data-open={open}>
        <div
          className="wa__panel"
          role="dialog"
          aria-modal="false"
          aria-labelledby="wa-title"
          aria-hidden={!open}
          inert={!open}
        >
          <div className="wa__head">
            <span className="wa__avatar">
              <MessageCircle size={20} />
            </span>
            <div>
              <strong id="wa-title" lang="tr">
                Elif Rayman
              </strong>
              <small>WhatsApp · {contactConfig.phoneDisplay}</small>
            </div>
            <button
              className="wa__close"
              onClick={() => setOpen(false)}
              aria-label={tx('Close', 'Kapat')}
            >
              <X size={18} />
            </button>
          </div>

          <div className="wa__body">
            <p className="wa__label">{tx('Choose a topic', 'Konu seçin')}</p>
            <div className="wa__chips">
              {topics.map((t) => (
                <button
                  key={t.label}
                  type="button"
                  data-active={t.label === topic}
                  onClick={() => pick(t.label)}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <label className="wa__label" htmlFor="wa-msg">
              {tx('Your message', 'Mesajınız')}
            </label>
            <textarea
              id="wa-msg"
              ref={area}
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <label className="wa__label" htmlFor="wa-name">
              {tx('Your name (optional)', 'Adınız (isteğe bağlı)')}
            </label>
            <input
              id="wa-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
            />
            <small className="notice">
              {tx(
                'Please do not share sensitive health information.',
                'Lütfen hassas sağlık bilgileri paylaşmayın.',
              )}
            </small>
            <a
              className="btn btn--wa"
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-disabled={!message.trim()}
              onClick={(e) => {
                if (!message.trim()) e.preventDefault();
                else setOpen(false);
              }}
            >
              <Send size={16} />
              <span>{tx('Send on WhatsApp', "WhatsApp'tan gönder")}</span>
            </a>
            <div className="wa__alt">
              <a href={`tel:${contactConfig.phone}`}>
                <Phone size={14} /> {c.actions.call}
              </a>
              <a href={`mailto:${contactConfig.email}`}>
                <Mail size={14} /> {c.actions.email}
              </a>
            </div>
          </div>
        </div>
        <button
          className="wa__trigger"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={
            open
              ? tx('Close WhatsApp', 'WhatsApp penceresini kapat')
              : tx('Message on WhatsApp', 'WhatsApp ile yazın')
          }
        >
          {open ? <X size={22} /> : <MessageCircle size={22} />}
        </button>
      </div>
    </>
  );
}
