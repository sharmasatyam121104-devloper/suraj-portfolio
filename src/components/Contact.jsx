import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/portfolio';
import Icon from './Icons';
import SectionHeading from './SectionHeading';

export default function Contact() {
  const [status, setStatus] = useState(null);
  const timeoutRef = useRef(null);

  useEffect(
    () => () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    },
    [],
  );

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const message = String(data.get('message') || '').trim();

    if (!name || !email || message.length < 5) {
      setStatus({ type: 'error', text: 'Please add your name, email and a short project note.' });
      return;
    }

    const subject = encodeURIComponent(`Video editing enquiry from ${name}`);
    const body = encodeURIComponent(`Hi Suraj,\n\n${message}\n\n— ${name}\n${email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus({
      type: 'success',
      text: `Your email app should open now. If it doesn’t, write to ${profile.email} directly.`,
    });

    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    timeoutRef.current = window.setTimeout(() => setStatus(null), 12000);
  };

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="contact-bg" aria-hidden="true" />
      <div className="container contact-grid">
        <div className="contact-copy">
          <SectionHeading id="contact-title" kicker="Contact" title="Have a video in mind? Let’s edit it.">
            <p className="section-lede section-lede--left">
              Tell me what you’re working on — a Reel, a Short or a fresh edit. Drop the details below and
              I’ll get back to you by email.
            </p>
          </SectionHeading>

          <ul className="contact-list" data-reveal style={{ '--reveal-delay': '90ms' }}>
            <li>
              <a className="contact-item" href={`mailto:${profile.email}`}>
                <span className="contact-icon" aria-hidden="true">
                  <Icon name="mail" size={19} />
                </span>
                <span className="contact-item-text">
                  <span>Email</span>
                  <strong>{profile.email}</strong>
                </span>
                <Icon name="arrowUpRight" size={17} className="contact-arrow" />
              </a>
            </li>
            <li>
              <a className="contact-item" href={profile.phoneHref}>
                <span className="contact-icon" aria-hidden="true">
                  <Icon name="phone" size={19} />
                </span>
                <span className="contact-item-text">
                  <span>Phone</span>
                  <strong>{profile.phoneDisplay}</strong>
                </span>
                <Icon name="arrowUpRight" size={17} className="contact-arrow" />
              </a>
            </li>
            <li>
              <div className="contact-item contact-item--static">
                <span className="contact-icon" aria-hidden="true">
                  <Icon name="mapPin" size={19} />
                </span>
                <span className="contact-item-text">
                  <span>Location</span>
                  <strong>{profile.location}</strong>
                </span>
              </div>
            </li>
          </ul>
        </div>

        <div className="contact-form-card" data-reveal style={{ '--reveal-delay': '140ms' }}>
          <div className="form-head">
            <span className="form-dot" aria-hidden="true" />
            <p>Start a conversation</p>
          </div>
          <form className="contact-form" onSubmit={handleSubmit} noValidate={false}>
            <div className="form-row">
              <div className="field">
                <label htmlFor="name">Your name</label>
                <input id="name" name="name" type="text" autoComplete="name" placeholder="e.g. Aarav Sharma" required />
              </div>
              <div className="field">
                <label htmlFor="email">Email address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                />
              </div>
            </div>
            <div className="field">
              <label htmlFor="message">Tell me about your project</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="What are we editing? Share the format, length and anything else I should know."
                required
              />
            </div>
            <button type="submit" className="btn btn-primary btn-lg form-submit">
              Send message
              <Icon name="send" size={17} />
            </button>
            <p className="form-note">
              This opens your email app with the message ready to send. Nothing is stored on this site.
            </p>
            <div className={`form-status ${status ? `is-${status.type}` : ''}`} role="status" aria-live="polite">
              {status ? status.text : ''}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
