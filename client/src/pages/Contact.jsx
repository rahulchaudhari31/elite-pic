import { useState } from 'react';
import contact from '../data/contact.js';
import PageHero from '../components/layout/PageHero.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import Button from '../components/ui/Button.jsx';
import Icon from '../components/ui/Icon.jsx';
import { apiRequest } from '../lib/api.js';
import { useToast } from '../context/ToastContext.jsx';

export default function Contact() {
  const { hero, methods, offices, map, form, reassurance } = contact;
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const toast = useToast();

  async function handleSubmit(event) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const payload = {
      ...Object.fromEntries(new FormData(formElement).entries()),
      source: 'contact-page',
    };
    setSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      const data = await apiRequest('/api/contact', {
        method: 'POST',
        body: payload,
      });

      const message = data.reference
        ? `Thank you — your enquiry has been received. Your reference is ${data.reference}. We will be in touch within one working day.`
        : data.message ||
          'Thank you — your enquiry has been received. We will be in touch within one working day.';

      setStatus({ type: 'ok', message });
      toast.success('Your enquiry has been received.', { title: 'Message sent' });
      formElement.reset();
    } catch (error) {
      setStatus({ type: 'error', message: error.message });
      toast.error(error.message || 'We could not send your enquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <PageHero {...hero} />

      <section className="section">
        <div className="container contact-grid">
          <div>
            <div className="contact-cards">
              {methods.map((method) => (
                <div key={method.title} className="contact-card">
                  <span className="icon-badge icon-badge--sm" aria-hidden="true">
                    <Icon name={method.icon} size={19} />
                  </span>
                  <div>
                    <h3 className="contact-card__title">{method.title}</h3>
                    <p className="contact-card__text">{method.text}</p>
                    {method.link && (
                      <a href={method.link.href} className="link-arrow" style={{ marginTop: 6 }}>
                        {method.link.label}
                        <Icon name="arrow-right" size={15} />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="panel" style={{ marginTop: 24 }}>
              <h3 className="panel__title">{reassurance.title}</h3>
              <ul className="check-list">
                {reassurance.items.map((item) => (
                  <li key={item} className="check-list__item">
                    <span className="check-bullet" aria-hidden="true">
                      <Icon name="check" size={12} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="contact-form">
            <SectionHeading
              align="left"
              eyebrow={form.eyebrow}
              title={form.title}
              text={form.text}
            />
            <form onSubmit={handleSubmit} aria-busy={submitting}>
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="name">
                    Full name <span>*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your full name"
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="email">
                    Email address <span>*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="phone">Phone number</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="07123 456789"
                  />
                </div>
                <div className="field">
                  <label htmlFor="service">
                    Service of interest <span>*</span>
                  </label>
                  <select id="service" name="service" required defaultValue="">
                    <option value="" disabled>
                      Select a service
                    </option>
                    {form.services.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field field--full">
                  <label htmlFor="message">
                    Tell us about your situation <span>*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Share a little about your case, your goals and any deadlines."
                    minLength={10}
                    required
                  />
                </div>
                <div className="field field--full">
                  <label htmlFor="heardFrom">How did you hear about us?</label>
                  <select id="heardFrom" name="heardFrom" defaultValue="">
                    <option value="">Prefer not to say</option>
                    {form.heardFrom.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <p className="form-note">{form.note}</p>

              {status.message && (
                <div
                  className={`form-status form-status--${status.type === 'ok' ? 'ok' : 'error'}`}
                  role={status.type === 'ok' ? 'status' : 'alert'}
                  aria-live="polite"
                >
                  {status.message}
                </div>
              )}

              <div style={{ marginTop: 20 }}>
                <Button type="submit" arrow disabled={submitting} block>
                  {submitting ? 'Sending…' : 'Send enquiry'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </section>

      <section className="section section--card">
        <div className="container">
          <SectionHeading
            eyebrow="Our offices"
            title="Birmingham head office, appointments nationwide"
            text="Visit us in Birmingham or arrange a phone or video consultation from wherever you are."
          />
          <div className="office-grid">
            {offices.map((office) => (
              <div key={office.city} className="office-card">
                <div className="office-card__city">
                  <h3>{office.city}</h3>
                  <span className="office-card__tag">{office.tag}</span>
                </div>
                <p>{office.address}</p>
                <p>
                  <a href={`tel:${office.phone.replace(/\s/g, '')}`}>{office.phone}</a> ·{' '}
                  <a href={`mailto:${office.email}`}>{office.email}</a>
                </p>
                <p>{office.hours}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow={map.eyebrow} title={map.title} text={map.text} />
          <div className="contact-map">
            <iframe src={map.src} title={map.label} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </section>
    </>
  );
}
