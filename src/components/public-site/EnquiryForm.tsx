'use client';

import { useState } from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import {
  appliances,
  business,
  contactReady,
  displayPhone,
  whatsappReady,
  phoneHref,
  whatsappHref,
} from './site-data';

const TIME_SLOTS = ['Today', 'Tomorrow', 'Flexible'] as const;

export function EnquiryForm({ initial = 'AC repair' }: { initial?: string }) {
  const [service, setService] = useState(initial);
  const [pin, setPin] = useState('');
  const [slot, setSlot] = useState<(typeof TIME_SLOTS)[number]>('Today');
  const [issue, setIssue] = useState('');
  const [pinError, setPinError] = useState('');

  if (!contactReady) {
    return (
      <p className="fs-disclaimer">
        Phone details are being updated. Enquiries will be available shortly.
      </p>
    );
  }

  if (!whatsappReady) {
    return (
      <div className="fs-form">
        <h3>Call to request a visit</h3>
        <p>
          Share your appliance issue, PIN code and a convenient time. We’ll confirm availability and
          charges on the call.
        </p>
        <a className="fs-btn fs-btn-accent" href={phoneHref}>
          <Phone size={17} /> Call {displayPhone}
        </a>
        <small>{business.hours}</small>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(pin)) {
      setPinError('Please enter a valid 6-digit PIN code.');
      return;
    }
    setPinError('');
    const msg = [
      `Hello FixandSell, I need help with ${service}.`,
      `PIN code: ${pin}`,
      `Preferred day: ${slot}`,
      issue.trim() && `Issue: ${issue.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');
    window.location.href = whatsappHref(msg);
  };

  return (
    <form className="fs-form" onSubmit={handleSubmit} noValidate>
      <div className="fs-form-head">
        <h3>Quick service enquiry</h3>
        <p>Send your details on WhatsApp and we’ll reply with slot availability.</p>
      </div>

      <label>
        Which appliance?
        <select value={service} onChange={(e) => setService(e.target.value)}>
          {[
            ...appliances.map((x) => x.title),
            'Appliance rental',
            'Buy or sell used appliance',
            'General enquiry',
          ].map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </label>

      <label>
        Area PIN code
        <input
          required
          inputMode="numeric"
          maxLength={6}
          value={pin}
          aria-invalid={Boolean(pinError)}
          onChange={(e) => {
            const val = e.target.value.replace(/\D/g, '');
            setPin(val);
            if (pinError && /^\d{6}$/.test(val)) setPinError('');
          }}
          placeholder="110044"
          autoComplete="postal-code"
        />
        {pinError && <span className="fs-field-err">{pinError}</span>}
      </label>

      <div className="fs-slot-group">
        <span className="fs-slot-label">Preferred day</span>
        <div className="fs-slots" role="radiogroup" aria-label="Preferred day">
          {TIME_SLOTS.map((t) => (
            <button
              key={t}
              type="button"
              role="radio"
              aria-checked={slot === t}
              className={`fs-slot-btn ${slot === t ? 'is-active' : ''}`}
              onClick={() => setSlot(t)}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <label>
        <span className="fs-label-row">
          <span>
            Brief note <span className="fs-muted">(optional)</span>
          </span>
          <span className="fs-char fs-mono">{issue.length}/400</span>
        </span>
        <textarea
          value={issue}
          onChange={(e) => setIssue(e.target.value)}
          maxLength={400}
          rows={3}
          placeholder="e.g. split AC not cooling since yesterday"
        />
      </label>

      <button className="fs-btn fs-btn-accent" type="submit">
        <MessageCircle size={18} /> Send Enquiry on WhatsApp
      </button>

      <div className="fs-form-foot">
        <small>
          Opens a pre-filled WhatsApp chat. Booking is confirmed only after we reply with a slot and
          inspection charge.
        </small>
        <a href={phoneHref} className="fs-call-alt">
          Prefer calling? <span className="fs-mono">{displayPhone}</span>
        </a>
      </div>
    </form>
  );
}
