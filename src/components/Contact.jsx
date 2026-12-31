import { useEffect, useRef, useState } from 'react';
import DotSign from './DotSign';
import SectionHeader from './SectionHeader';
import { profile } from '../data/profile';
import { sendContactMessage } from '../lib/email';
import './Contact.css';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const EMPTY = { name: '', email: '', message: '', company: '' };

// Opens the visitor's own email app with the message they already wrote. Very long
// links fail in some email apps, so a long message is left for them to paste.
function mailtoLink({ name, message }) {
  const subject = `?subject=${encodeURIComponent(`Message from ${name}`)}`;
  const body = `&body=${encodeURIComponent(message)}`;
  return `mailto:${profile.email}${subject}${body.length < 1800 ? body : ''}`;
}

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: 'idle' }); // idle, sending, sent, failed
  const sentRef = useRef(null);
  const failedRef = useRef(null);
  const nameRef = useRef(null);

  // The form is gone once a message is sent, so move focus to what replaced it.
  useEffect(() => {
    if (status.state === 'sent') sentRef.current.focus({ preventScroll: true });
    const alert = { sent: sentRef, failed: failedRef }[status.state]?.current;
    alert?.scrollIntoView({ block: 'nearest' });
  }, [status]);

  const markSent = () => {
    setStatus({ state: 'sent', name: form.name.trim(), email: form.email.trim() });
    setForm(EMPTY);
  };

  const writeAnother = () => {
    setStatus({ state: 'idle' });
    requestAnimationFrame(() => nameRef.current?.focus());
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: undefined });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Not `disabled`, which would drop keyboard focus from the button.
    if (status.state === 'sending') return;

    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please add your name.';
    if (!EMAIL_PATTERN.test(form.email)) nextErrors.email = 'Please add a valid email address.';
    if (!form.message.trim()) nextErrors.message = 'Please add a message.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    // Honeypot: bots that fill the hidden field get a silent no-op.
    if (form.company) {
      markSent();
      return;
    }

    setStatus({ state: 'sending' });
    try {
      await sendContactMessage(form);
      markSent();
    } catch (error) {
      console.error('Contact form error:', error);
      setStatus({ state: 'failed' });
    }
  };

  return (
    <section id="contact" className="container">
      <SectionHeader number="06" title="Let’s work together" />
      <div className="contact">
        <div className="contact__intro">
          <p>Got a project, a role, or something you’re tired of doing by hand?</p>
          <p className="quiet">A few lines are enough to start.</p>
          <p className="contact__direct">
            <a className="text-link" href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
          <p className="quiet">{profile.phone}</p>
        </div>

        <div className="contact__form-wrap">
          {status.state === 'sent' ? (
            <div className="contact__alert contact__alert--sent">
              <DotSign sign="sent" />
              <h3 ref={sentRef} tabIndex={-1}>Message sent</h3>
              <p className="quiet">
                Thanks, {status.name}. I’ll reply to <span className="contact__address">{status.email}</span>.
              </p>
              <button type="button" className="contact__again text-link" onClick={writeAnother}>
                Write another message
              </button>
            </div>
          ) : (
            <form className="contact__form" onSubmit={handleSubmit} noValidate>
              <div className="contact__field-group">
                <label className="contact__label" htmlFor="contact-name">Name</label>
                <input
                  ref={nameRef}
                  id="contact-name"
                  className="contact__field"
                  name="name"
                  type="text"
                  autoComplete="name"
                  maxLength={100}
                  value={form.name}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                />
                {errors.name && (
                  <p id="contact-name-error" className="contact__error">{errors.name}</p>
                )}
              </div>

              <div className="contact__field-group">
                <label className="contact__label" htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  className="contact__field"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  value={form.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                />
                {errors.email && (
                  <p id="contact-email-error" className="contact__error">{errors.email}</p>
                )}
              </div>

              <div className="contact__field-group">
                <label className="contact__label" htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  className="contact__field contact__field--area"
                  name="message"
                  rows={5}
                  maxLength={5000}
                  value={form.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                />
                {errors.message && (
                  <p id="contact-message-error" className="contact__error">{errors.message}</p>
                )}
              </div>

              <div className="contact__honeypot" aria-hidden="true">
                <label htmlFor="contact-company">Company</label>
                <input
                  id="contact-company"
                  name="company"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.company}
                  onChange={handleChange}
                />
              </div>

              <div className="contact__actions">
                <button
                  type="submit"
                  className="pill"
                  aria-disabled={status.state === 'sending'}
                >
                  {{ sending: 'Sending…', failed: 'Try again' }[status.state] ?? 'Send message'}
                </button>
              </div>

              <div role="alert">
                {status.state === 'failed' && (
                  <div ref={failedRef} className="contact__alert contact__alert--failed">
                    <DotSign sign="failed" />
                    <div>
                      <h3>Your message didn’t send</h3>
                      <p className="quiet">
                        Everything you wrote is still here. Try again, or send it from your own email.
                      </p>
                      <a className="text-link" href={mailtoLink(form)}>Open in email</a>
                    </div>
                  </div>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
