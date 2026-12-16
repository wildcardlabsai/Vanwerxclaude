import { useState, type FormEvent } from 'react';
import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SectionTitle } from '../components/SectionTitle';
import { SocialLinks } from '../components/SocialLinks';
import { settings } from '../data/settings';
import { useSeo } from '../hooks/useSeo';
import '../styles/contact.css';

type Status = { kind: 'idle' | 'sending' | 'sent' | 'error' | 'not-configured'; message?: string };

export default function Contact() {
  useSeo({
    title: 'Contact',
    description: 'Get in touch with VANWERX about Volkswagen Transporter accessories, fitment questions or orders.',
  });

  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const endpoint = settings.contact.formEndpoint;
  const { email, phone, location } = settings.contact;

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    if (!endpoint) {
      setStatus({ kind: 'not-configured' });
      return;
    }
    setStatus({ kind: 'sending' });
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus({ kind: 'sent' });
    } catch {
      setStatus({ kind: 'error' });
    }
  };

  return (
    <>
      <PageHeader title="Contact" intro="Questions about fitment, a product or an order? Get in touch." />

      <section className="section">
        <div className="container contact">
          <div className="contact__info">
            <SectionTitle>Get in touch</SectionTitle>
            <ul className="contact__list">
              <li>
                <Mail aria-hidden="true" />
                <div>
                  <strong>Email</strong>
                  {email ? <a href={`mailto:${email}`}>{email}</a> : <span className="muted">To be confirmed</span>}
                </div>
              </li>
              <li>
                <Phone aria-hidden="true" />
                <div>
                  <strong>Phone</strong>
                  {phone ? <a href={`tel:${phone.replace(/\s/g, '')}`}>{phone}</a> : <span className="muted">To be confirmed</span>}
                </div>
              </li>
              <li>
                <MapPin aria-hidden="true" />
                <div>
                  <strong>Based in</strong>
                  <span>{location}</span>
                </div>
              </li>
            </ul>

            <p>For questions about an existing order, message us through Etsy and we’ll pick it up there.</p>
            {settings.etsyShopUrl && (
              <a href={settings.etsyShopUrl} target="_blank" rel="noopener noreferrer" className="btn btn--outline-dark">
                Message us on Etsy <ExternalLink aria-hidden="true" />
              </a>
            )}

            <h3 className="contact__social-title">Follow VANWERX</h3>
            <SocialLinks className="social--dark" />
          </div>

          <form className="contact__form" onSubmit={onSubmit} noValidate>
            <div className="field">
              <label htmlFor="c-name">Name</label>
              <input id="c-name" name="name" type="text" autoComplete="name" required />
            </div>
            <div className="field">
              <label htmlFor="c-email">Email</label>
              <input id="c-email" name="email" type="email" autoComplete="email" required />
            </div>
            <div className="field">
              <label htmlFor="c-van">Your Transporter <span className="muted">(optional)</span></label>
              <input id="c-van" name="vehicle" type="text" placeholder="e.g. 2015 T5.1 SWB" />
            </div>
            <div className="field">
              <label htmlFor="c-message">Message</label>
              <textarea id="c-message" name="message" rows={6} required />
            </div>
            <button type="submit" className="btn btn--red" disabled={status.kind === 'sending'}>
              {status.kind === 'sending' ? 'Sending…' : 'Send message'}
            </button>

            <div className="form-status" role="status" aria-live="polite">
              {status.kind === 'not-configured' && (
                <p className="form-status__warn">
                  Online messages aren’t set up yet, so this message has <strong>not</strong> been sent. Please
                  contact us through Etsy or our social channels for now.
                </p>
              )}
              {status.kind === 'sent' && <p className="form-status__ok">Thanks, your message has been sent. We’ll be in touch soon.</p>}
              {status.kind === 'error' && (
                <p className="form-status__warn">Sorry, your message couldn’t be sent. Please try again later.</p>
              )}
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
