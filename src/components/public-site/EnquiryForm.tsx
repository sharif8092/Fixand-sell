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

export function EnquiryForm({ initial = 'AC repair' }: { initial?: string }) {
  const [service, setService] = useState(initial);
  const [pin, setPin] = useState('');
  const [issue, setIssue] = useState('');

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

  return (
    <form
      className="fs-form"
      onSubmit={(e) => {
        e.preventDefault();
        const msg = [
          `Hello FixandSell, I need help with ${service}.`,
          `PIN code: ${pin}`,
          issue.trim() && `Issue: ${issue.trim()}`,
        ]
          .filter(Boolean)
          .join('\n');
        window.location.href = whatsappHref(msg);
      }}
    >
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
          pattern="[0-9]{6}"
          maxLength={6}
          value={pin}
          onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
          placeholder="110044"
          autoComplete="postal-code"
        />
      </label>

      <label>
        Brief note about the issue <span className="fs-muted">(optional)</span>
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
      <small>
        Opens a pre-filled WhatsApp chat with {business.name}. Your visit is confirmed only once we
        reply with a time slot and inspection charge.
      </small>
    </form>
  );
}
