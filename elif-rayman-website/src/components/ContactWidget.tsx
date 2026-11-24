'use client';
import { Mail, MessageCircle, Phone, X } from 'lucide-react';
import { useState } from 'react';
import { contactConfig, whatsappUrl } from '@/config/site';
import { type Locale, getCopy } from '@/lib/content';
export function ContactWidget({ locale }: { locale: Locale }) { const [open,setOpen]=useState(false); const c=getCopy(locale); return <div className="contact-widget">{open&&<div className="contact-widget__panel"><strong>{c.cta.title}</strong><p>{locale==='tr'?'Genel bir bilgi talebiyle başlayın.':'Start with a general enquiry.'}</p><div className="contact-widget__actions"><a href={whatsappUrl(locale)} target="_blank" rel="noreferrer"><MessageCircle size={16}/> WhatsApp</a><a href={`tel:${contactConfig.phone}`}><Phone size={16}/> {c.actions.call}</a><a href={`mailto:${contactConfig.email}`}><Mail size={16}/> {c.actions.email}</a></div></div>}<button className="contact-widget__trigger" onClick={()=>setOpen(!open)} aria-label={open?'Close contact options':'Open contact options'}>{open?<X size={23}/>:<MessageCircle size={23}/>}</button></div>; }
