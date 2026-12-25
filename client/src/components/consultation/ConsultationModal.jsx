import { useEffect, useRef, useState } from 'react';
import Icon from '../ui/Icon.jsx';
import { SERVICES, CONTACT } from '../../data/services.js';
import { apiRequest } from '../../lib/api.js';
import { useToast } from '../../context/ToastContext.jsx';

const EMPTY_FORM = {
  name: '',
  email: '',
  phone: '',
  visaType: '',
  preferredDate: '',
  message: '',
};

function todayInputValue() {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offset).toISOString().slice(0, 10);
}

export default function ConsultationModal({ open, onClose, defaultService = '' }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState({ type: 'idle', message: '', reference: '' });
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const modalRef = useRef(null);
  const closeRef = useRef(null);
  const toast = useToast();
  const today = todayInputValue();

  useEffect(() => {
    if (!open) return undefined;

    setForm({ ...EMPTY_FORM, visaType: defaultService || '' });
    setStatus({ type: 'idle', message: '', reference: '' });
    setFieldErrors({});
    setSubmitting(false);

    const previouslyFocused = document.activeElement;
    const body = document.body;
    const previousOverflow = body.style.overflow;
    const previousPadding = body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) body.style.paddingRight = `${scrollbarWidth}px`;

    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 30);

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab' || !modalRef.current) return;

      const focusable = Array.from(
        modalRef.current.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((element) => element.offsetParent !== null);

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', onKeyDown);
      body.style.overflow = previousOverflow;
      body.style.paddingRight = previousPadding;
      if (previouslyFocused instanceof HTMLElement) {
        previouslyFocused.focus();
      }
    };
  }, [open, defaultService, onClose]);

  if (!open) return null;

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setFieldErrors((current) => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setStatus({ type: 'idle', message: '', reference: '' });
    setFieldErrors({});

    try {
      const data = await apiRequest('/api/consultation', {
        method: 'POST',
        body: { ...form, source: 'consultation-modal' },
      });

      setStatus({
        type: 'success',
        message:
          data.message ||
          'Your consultation request has been received. We will contact you shortly to confirm your appointment.',
        reference: data.reference || '',
      });
      toast.success('Your consultation request has been received.', {
        title: 'Request sent',
      });
    } catch (error) {
      const errors = Array.isArray(error.data?.errors) ? error.data.errors : [];
      if (errors.length > 0) {
        setFieldErrors(
          Object.fromEntries(errors.map((entry) => [entry.field, entry.message]))
        );
      }
      setStatus({
        type: 'error',
        message: error.message || 'We could not send your request. Please try again.',
        reference: '',
      });
      toast.error(error.message || 'We could not send your request. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const isSuccess = status.type === 'success';

  return (
    <div
      className="modal-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="consultation-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="consultation-modal-title"
        ref={modalRef}
      >
        <button
          type="button"
          className="consultation-modal__close"
          aria-label="Close consultation form"
          onClick={onClose}
          ref={closeRef}
        >
          <Icon name="close" size={20} />
        </button>

        {isSuccess ? (
          <div className="consultation-success" aria-live="polite">
            <span className="consultation-success__icon" aria-hidden="true">
              <Icon name="check-circle" size={34} />
            </span>
            <span className="consultation-modal__eyebrow">Request received</span>
            <h2 id="consultation-modal-title" className="consultation-modal__title">
              Thank you, {form.name.split(' ')[0] || 'we have your details'}
            </h2>
            <p className="consultation-modal__intro">{status.message}</p>

            {status.reference && (
              <div className="consultation-success__reference">
                <span>Your reference</span>
                <strong>{status.reference}</strong>
              </div>
            )}

            <ul className="consultation-success__list">
              <li>
                <Icon name="check" size={15} />
                We will review your details and confirm the right adviser.
              </li>
              <li>
                <Icon name="check" size={15} />
                Expect a call or email within one working day.
              </li>
              <li>
                <Icon name="check" size={15} />
                There is no obligation to proceed.
              </li>
            </ul>

            <div className="consultation-modal__actions">
              <button type="button" className="btn btn--primary" onClick={onClose}>
                Back to the site
              </button>
              <a className="btn btn--outline" href={CONTACT.phoneHref}>
                <Icon name="phone" size={16} />
                Call {CONTACT.phone}
              </a>
            </div>
          </div>
        ) : (
          <>
            <div className="consultation-modal__header">
              <span className="consultation-modal__icon" aria-hidden="true">
                <Icon name="calendar" size={22} />
              </span>
              <div>
                <span className="consultation-modal__eyebrow">Free eligibility check</span>
                <h2 id="consultation-modal-title" className="consultation-modal__title">
                  Book a consultation
                </h2>
                <p className="consultation-modal__intro">
                  Tell us a little about your case and we will confirm a suitable appointment
                  within one working day.
                </p>
              </div>
            </div>

            <form className="consultation-form" onSubmit={handleSubmit} noValidate>
              <div className="modal-form-grid">
                <div className="field">
                  <label htmlFor="consultation-name">
                    Full name <span>*</span>
                  </label>
                  <input
                    id="consultation-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={updateField}
                    aria-invalid={Boolean(fieldErrors.name)}
                    required
                  />
                  {fieldErrors.name && <span className="field-error">{fieldErrors.name}</span>}
                </div>

                <div className="field">
                  <label htmlFor="consultation-email">
                    Email address <span>*</span>
                  </label>
                  <input
                    id="consultation-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={updateField}
                    aria-invalid={Boolean(fieldErrors.email)}
                    required
                  />
                  {fieldErrors.email && <span className="field-error">{fieldErrors.email}</span>}
                </div>

                <div className="field">
                  <label htmlFor="consultation-phone">
                    Phone number <span>*</span>
                  </label>
                  <input
                    id="consultation-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="07123 456789"
                    value={form.phone}
                    onChange={updateField}
                    aria-invalid={Boolean(fieldErrors.phone)}
                    required
                  />
                  {fieldErrors.phone && <span className="field-error">{fieldErrors.phone}</span>}
                </div>

                <div className="field">
                  <label htmlFor="consultation-visa">
                    Visa type <span>*</span>
                  </label>
                  <select
                    id="consultation-visa"
                    name="visaType"
                    value={form.visaType}
                    onChange={updateField}
                    aria-invalid={Boolean(fieldErrors.visaType)}
                    required
                  >
                    <option value="" disabled>
                      Select a service
                    </option>
                    {SERVICES.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.visaType && (
                    <span className="field-error">{fieldErrors.visaType}</span>
                  )}
                </div>

                <div className="field field--full">
                  <label htmlFor="consultation-date">
                    Preferred date <span>*</span>
                  </label>
                  <input
                    id="consultation-date"
                    name="preferredDate"
                    type="date"
                    min={today}
                    value={form.preferredDate}
                    onChange={updateField}
                    aria-invalid={Boolean(fieldErrors.preferredDate)}
                    required
                  />
                  {fieldErrors.preferredDate && (
                    <span className="field-error">{fieldErrors.preferredDate}</span>
                  )}
                </div>

                <div className="field field--full">
                  <label htmlFor="consultation-message">Anything we should know?</label>
                  <textarea
                    id="consultation-message"
                    name="message"
                    placeholder="Share a little about your case, your goals and any deadlines."
                    value={form.message}
                    onChange={updateField}
                    aria-invalid={Boolean(fieldErrors.message)}
                  />
                  {fieldErrors.message && (
                    <span className="field-error">{fieldErrors.message}</span>
                  )}
                </div>
              </div>

              {status.type === 'error' && status.message && (
                <div className="form-status form-status--error" role="alert">
                  {status.message}
                </div>
              )}

              <p className="consultation-form__note">
                By submitting this form you agree to be contacted about your enquiry. Your details
                are never shared with third parties.
              </p>

              <div className="consultation-form__actions">
                <button type="submit" className="btn btn--primary btn--block" disabled={submitting}>
                  {submitting ? 'Sending request…' : 'Request my consultation'}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
