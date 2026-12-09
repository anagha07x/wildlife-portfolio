'use client';

import { useActionState, useEffect, useState } from 'react';
import { submitInquiry, type ContactState } from './actions';

const initialState: ContactState = { status: 'idle', message: '' };
const inquiryTypes = ['Fine-Art Print Purchase', 'Editorial / Commercial Image Licensing', 'Expedition / Conservation Assignment', 'General Collaboration'];
const faqs = [
  { q: 'Can I license an image for editorial use?', a: 'Yes. Include the image title, publication, territory, format, and intended use. A written license is agreed before delivery.' },
  { q: 'Are prints made to order?', a: 'Print enquiries are handled individually. Ask about the image, print size, paper, and delivery region.' },
  { q: 'Can you accept conservation assignments?', a: 'Assignments are considered with local partners and access rules in place. Share the habitat, dates, team, and purpose.' },
];

export default function ContactPage() {
  const [state, action, pending] = useActionState(submitInquiry, initialState);
  const [copied, setCopied] = useState(false);
  const [subject, setSubject] = useState(inquiryTypes[0]);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const value = params.get('subject');
    if (value) setSubject(inquiryTypes.includes(value) ? value : inquiryTypes[1]);
  }, []);
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText('Email address not configured'); setCopied(true); window.setTimeout(() => setCopied(false), 1800); }
    catch { setCopied(true); }
  };
  return <div className="contact-page"><section className="archive-heading"><span className="section-kicker">Prints · licensing · assignments</span><h1>Write with<br />a clear purpose.</h1><p>Tell me what the image or the field work needs to do.</p></section><div className="contact-layout"><form className="inquiry-form" action={action}><label>Your name<input name="name" autoComplete="name" required /></label><label>Email address<input name="email" type="email" autoComplete="email" required /></label><label>Type of enquiry<select name="subject" value={subject} onChange={(event) => setSubject(event.target.value)}>{inquiryTypes.map((type) => <option key={type}>{type}</option>)}</select></label><label>Image, project, or assignment<textarea name="message" rows={6} required placeholder="Share the image title or a few details about the project." /></label><button className="submit-button" type="submit" disabled={pending}>{pending ? 'Preparing…' : 'Send enquiry'} <span>↗</span></button>{state.message && <p className={`form-message ${state.status}`} role="status">{state.message}</p>}<p className="form-small">Preview validates the form only. Server-side email delivery needs a configured Resend key and recipient.</p></form><aside className="contact-aside"><div className="contact-channel"><span className="section-kicker">Direct channel</span><p className="email-unconfigured">Email address to be configured</p><button className="text-link" onClick={copyEmail}>{copied ? 'Copied placeholder' : 'Copy setup note'} <span>↗</span></button></div><div className="contact-channel"><span className="section-kicker">Field notes elsewhere</span><a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram ↗</a><a href="https://www.vimeo.com/" target="_blank" rel="noreferrer">Vimeo ↗</a></div><div className="faq-list"><span className="section-kicker">Licensing questions</span>{faqs.map((faq) => <details key={faq.q}><summary>{faq.q}</summary><p>{faq.a}</p></details>)}</div></aside></div></div>;
}
