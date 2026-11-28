'use client';
import { MessageCircle, Phone, Mail, Send, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { contactConfig } from '@/config/site';
import { type Locale, getCopy } from '@/lib/content';

/** Any component can open the composer with: window.dispatchEvent(new Event('wa:open')) */
export const WA_OPEN = 'wa:open';

/**
 * WhatsApp composer: pick a topic, adjust the pre-written message, send.
 * Every wa.me link on the page opens this instead of jumping straight to WhatsApp
 * (without JS those links still work as plain links).
 */
export function ContactWidget({ locale }: { locale: Locale }) {
  const c = getCopy(locale);
  const tr = locale === 'tr';
  const [open, setOpen] = useState(false);
  const general = tr ? 'Genel bilgi' : 'General enquiry';
  const topics = useMemo(() => [general, ...c.treatments.list.map((t) => t.title), c.nav.tourism], [c, general]);
  const template = (topic: string) => topic === general
    ? (tr ? "Merhaba, diş tedavileri ve Türkiye'deki diş sağlığı turizmi hakkında bilgi almak istiyorum." : 'Hello, I would like to receive information about dental treatments and dental tourism in Türkiye.')
    : (tr ? `Merhaba, ${topic.toLocaleLowerCase('tr')} hakkında bilgi almak istiyorum.` : `Hello, I would like to receive information about ${topic.toLowerCase()}.`);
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
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener(WA_OPEN, show);
    document.addEventListener('click', intercept);
    window.addEventListener('keydown', esc);
    return () => { window.removeEventListener(WA_OPEN, show); document.removeEventListener('click', intercept); window.removeEventListener('keydown', esc); };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('wa-open', open);
    if (open) setTimeout(() => area.current?.focus({ preventScroll: true }), 350);
  }, [open]);

  function pick(t: string) { setTopic(t); setMessage(template(t)); }

  const text = name.trim() ? `${message.trim()}\n\n— ${name.trim()}` : message.trim();
  const href = `https://wa.me/${contactConfig.whatsappNumber}?text=${encodeURIComponent(text)}`;

  return (
    <>
      <div className="wa__scrim" onClick={() => setOpen(false)} aria-hidden="true" />
      <div className="wa" data-open={open}>
        <div className="wa__panel" role="dialog" aria-modal="false" aria-labelledby="wa-title" aria-hidden={!open} inert={!open}>
          <div className="wa__head">
            <span className="wa__avatar"><MessageCircle size={20} /></span>
            <div>
              <strong id="wa-title" lang="tr">Elif Rayman</strong>
              <small>WhatsApp · {contactConfig.phoneDisplay}</small>
            </div>
            <button className="wa__close" onClick={() => setOpen(false)} aria-label={tr ? 'Kapat' : 'Close'}><X size={18} /></button>
          </div>

          <div className="wa__body">
            <p className="wa__label">{tr ? 'Konu seçin' : 'Choose a topic'}</p>
            <div className="wa__chips">
              {topics.map((t) => <button key={t} type="button" data-active={t === topic} onClick={() => pick(t)}>{t}</button>)}
            </div>
            <label className="wa__label" htmlFor="wa-msg">{tr ? 'Mesajınız' : 'Your message'}</label>
            <textarea id="wa-msg" ref={area} rows={4} value={message} onChange={(e) => setMessage(e.target.value)} />
            <label className="wa__label" htmlFor="wa-name">{tr ? 'Adınız (isteğe bağlı)' : 'Your name (optional)'}</label>
            <input id="wa-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
            <small className="notice">{tr ? 'Lütfen hassas sağlık bilgileri paylaşmayın.' : 'Please do not share sensitive health information.'}</small>
            <a className="btn btn--wa" href={href} target="_blank" rel="noreferrer" aria-disabled={!message.trim()} onClick={(e) => { if (!message.trim()) e.preventDefault(); else setOpen(false); }}>
              <Send size={16} /><span>{tr ? "WhatsApp'tan gönder" : 'Send on WhatsApp'}</span>
            </a>
            <div className="wa__alt">
              <a href={`tel:${contactConfig.phone}`}><Phone size={14} /> {c.actions.call}</a>
              <a href={`mailto:${contactConfig.email}`}><Mail size={14} /> {c.actions.email}</a>
            </div>
          </div>
        </div>
        <button className="wa__trigger" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? (tr ? 'WhatsApp penceresini kapat' : 'Close WhatsApp') : (tr ? 'WhatsApp ile yazın' : 'Message on WhatsApp')}>
          {open ? <X size={22} /> : <MessageCircle size={22} />}
        </button>
      </div>
    </>
  );
}
