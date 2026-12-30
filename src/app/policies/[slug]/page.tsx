import { notFound } from 'next/navigation';
import { business, disclaimer, displayPhone, phoneHref } from '@/components/public-site/site-data';

const docs: Record<string, { title: string; sections: { heading: string; text: string }[] }> = {
  'privacy-policy': {
    title: 'Privacy policy',
    sections: [
      {
        heading: 'Enquiry details',
        text: 'When you use our enquiry form, it opens a WhatsApp message with your selected service, PIN code and any note you add. Our website does not store those details on a server or database. When you call or message us directly, we only receive the information you choose to share.',
      },
      {
        heading: 'How we use it',
        text: 'We use your enquiry details solely to reply, check service coverage, share an estimate, and coordinate the work you ask for. Please do not send sensitive personal or payment information in your initial message.',
      },
      {
        heading: 'Third-party platforms',
        text: 'Phone calls and WhatsApp messages are governed by their respective privacy policies. We do not run advertising or tracking cookies on this site.',
      },
      {
        heading: 'Questions & requests',
        text: 'If you have questions about your enquiry details, call us directly using the number below.',
      },
    ],
  },
  'terms-and-conditions': {
    title: 'Service terms & charges',
    sections: [
      {
        heading: 'Independent service',
        text: disclaimer,
      },
      {
        heading: 'Availability & estimates',
        text: 'Submitting the enquiry form does not book a confirmed appointment. Please confirm area coverage, timing, visit or inspection charges, and applicable taxes when we reply. Repair and spare-part costs depend on diagnosis, and you will always get an estimate before work begins.',
      },
      {
        heading: 'Payments',
        text: 'We do not accept online payments or checkout on this website. Always review your written quote or invoice before paying.',
      },
      {
        heading: 'Rentals & used appliances',
        text: 'Confirm the exact model, condition, deposit, monthly or sale price, delivery charges, return rules, and any warranty in writing before committing.',
      },
    ],
  },
  'warranty-policy': {
    title: 'Warranty terms',
    sections: [
      {
        heading: 'Coverage on your invoice',
        text: 'Any applicable warranty on repairs or replaced spare parts, including its duration, exclusions and claim steps, is written directly on your estimate or service invoice.',
      },
      {
        heading: 'Raising a claim',
        text: 'Contact FixandSell with your invoice and a brief description of the issue so our team can check coverage and arrange the next step.',
      },
    ],
  },
  'cancellation-policy': {
    title: 'Cancellations & rescheduling',
    sections: [
      {
        heading: 'Home visits',
        text: 'Call or message us as early as you can to cancel or reschedule a visit. Confirm beforehand whether any visit or cancellation fee applies once a technician is dispatched.',
      },
      {
        heading: 'Rentals & sales',
        text: 'Confirm cancellation, deposit return, and refund rules in writing before making a payment or entering a rental or purchase agreement.',
      },
    ],
  },
};

docs['refund-and-return-policy'] = docs['cancellation-policy'];
docs['shipping-policy'] = docs['terms-and-conditions'];
docs['rental-policy'] = docs['terms-and-conditions'];

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = docs[slug];
  return d ? { title: d.title } : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = docs[slug];
  if (!d) notFound();
  return (
    <article className="fs-wrap fs-section fs-policy">
      <span className="fs-eyebrow">{business.name}</span>
      <h1>{d.title}</h1>
      <p className="fs-policy-meta">
        {business.name} · {business.area}
      </p>
      {d.sections.map((s) => (
        <section key={s.heading}>
          <h2>{s.heading}</h2>
          <p>{s.text}</p>
        </section>
      ))}
      <section className="fs-policy-contact">
        <h2>Contact</h2>
        <p>
          {business.phone && (
            <>
              <a className="fs-mono" href={phoneHref}>
                {displayPhone}
              </a>{' '}
              ·{' '}
            </>
          )}
          <span className="fs-mono">GSTIN {business.gst}</span>
        </p>
      </section>
    </article>
  );
}
