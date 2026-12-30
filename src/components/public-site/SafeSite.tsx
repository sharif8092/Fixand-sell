import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Phone,
  MessageCircle,
  Check,
  ChevronRight,
  MapPin,
  Clock,
} from 'lucide-react';
import {
  business,
  appliances,
  contactReady,
  displayPhone,
  whatsappReady,
  phoneHref,
  whatsappHref,
  disclaimer,
  type Appliance,
} from './site-data';
import { EnquiryForm } from './EnquiryForm';

function BrandMark() {
  return (
    <svg
      width="38"
      height="38"
      viewBox="0 0 38 38"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="fs-mark-svg"
    >
      <rect width="38" height="38" rx="8" fill="#14533D" />
      <path
        d="M9.5 10.5H23V14.2H13.6V17.4H20.8V21H13.6V27.5H9.5V10.5Z"
        fill="#FAF8F4"
      />
      <circle cx="26.5" cy="24.5" r="3.2" fill="#E07A3F" />
    </svg>
  );
}

export function Header() {
  return (
    <header className="fs-header">
      <div className="fs-topbar">
        <div className="fs-wrap fs-topbar-inner">
          <span>
            <MapPin size={13} /> {business.area}
            {business.hours ? (
              <>
                <span className="fs-sep">·</span>
                <Clock size={13} /> {business.hours}
              </>
            ) : null}
          </span>
          <span className="fs-mono fs-topbar-gst">GSTIN {business.gst}</span>
        </div>
      </div>

      <div className="fs-wrap fs-nav">
        <Link href="/" className="fs-logo" aria-label="FixandSell home">
          <BrandMark />
          <span className="fs-wordmark">
            <strong>
              Fix<em>and</em>Sell
            </strong>
            <small>{business.area}</small>
          </span>
        </Link>

        <nav aria-label="Main navigation">
          <Link href="/services">Repairs</Link>
          <Link href="/rentals">Rentals</Link>
          <Link href="/refurbished">Buy &amp; sell</Link>
          <Link href="/contact">Contact</Link>
        </nav>

        {contactReady && (
          <a className="fs-btn fs-navcall" href={phoneHref}>
            <Phone size={15} /> {displayPhone}
          </a>
        )}
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <>
      <footer className="fs-footer">
        <div className="fs-wrap fs-footgrid">
          <div className="fs-foot-brand">
            <h3>FixandSell</h3>
            <p>
              Home appliance repair, servicing, rentals and used appliance enquiries across{' '}
              {business.area}.
            </p>
            <p className="fs-foot-addr">{business.address}</p>
            <p className="fs-mono fs-foot-gst">GSTIN: {business.gst}</p>
          </div>

          <div>
            <h4>Repairs</h4>
            {appliances.map((a) => (
              <Link key={a.slug} href={`/${a.slug}`}>
                {a.title}
              </Link>
            ))}
          </div>

          <div>
            <h4>Info &amp; policies</h4>
            <Link href="/contact">Contact &amp; feedback</Link>
            <Link href="/policies/privacy-policy">Privacy policy</Link>
            <Link href="/policies/terms-and-conditions">Terms &amp; charges</Link>
            <Link href="/policies/warranty-policy">Warranty terms</Link>
            <Link href="/policies/cancellation-policy">Cancellations</Link>
          </div>

          <div>
            <h4>Reach us</h4>
            {contactReady && (
              <>
                <a className="fs-mono" href={phoneHref}>
                  {displayPhone}
                </a>
                {whatsappReady && (
                  <a href={whatsappHref('Hello FixandSell, I have an enquiry.')}>
                    Message on WhatsApp
                  </a>
                )}
              </>
            )}
            {business.email && <a href={`mailto:${business.email}`}>{business.email}</a>}
            <p>
              {business.area}
              {business.hours ? ` · ${business.hours}` : ''}
            </p>
            {business.profileUrl && (
              <a href={business.profileUrl} target="_blank" rel="noopener noreferrer">
                Google Business Profile
              </a>
            )}
            {business.reviewUrl && (
              <a href={business.reviewUrl} target="_blank" rel="noopener noreferrer">
                Write a Google review
              </a>
            )}
          </div>
        </div>

        <div className="fs-wrap fs-footbottom">
          <span>© {new Date().getFullYear()} FixandSell.</span>
          <span className="fs-foot-note">
            {disclaimer} Photos shown are for service reference.
          </span>
        </div>
      </footer>

      {contactReady && (
        <div className="fs-mobilebar">
          <a href={phoneHref}>
            <Phone size={18} /> Call now
          </a>
          {whatsappReady && (
            <a href={whatsappHref('Hello FixandSell, I need appliance repair.')}>
              <MessageCircle size={18} /> WhatsApp
            </a>
          )}
        </div>
      )}
    </>
  );
}

export function ServiceCards({
  showHelpTile = false,
  excludeSlug,
}: {
  showHelpTile?: boolean;
  excludeSlug?: string;
}) {
  const list = excludeSlug ? appliances.filter((a) => a.slug !== excludeSlug) : appliances;
  return (
    <div className={excludeSlug ? 'fs-services fs-services-four' : 'fs-services'}>
      {list.map((a) => (
        <Link className="fs-service" key={a.slug} href={`/${a.slug}`}>
          <div className="fs-service-img">
            <Image
              src={a.image}
              alt={`${a.title} service`}
              fill
              sizes="(max-width:700px) 100vw, (max-width:1000px) 50vw, 33vw"
            />
          </div>
          <div className="fs-service-copy">
            <h3>{a.title}</h3>
            <p>{a.short}</p>
            <span>
              See details <ArrowRight size={14} />
            </span>
          </div>
        </Link>
      ))}
      {showHelpTile && (
        <Link className="fs-service fs-service-help" href="/contact">
          <div>
            <span className="fs-kicker">Not sure what’s wrong?</span>
            <h3>Ask before you book</h3>
            <p>
              Tell us the sound, leak or error you’re seeing and we’ll let you know if it needs a
              home visit.
            </p>
            <span className="fs-help-link">
              Contact our team <ArrowRight size={14} />
            </span>
          </div>
        </Link>
      )}
    </div>
  );
}

function KeyFacts() {
  return (
    <ul className="fs-facts">
      <li>Estimate shared before repair</li>
      <li>GST service invoice</li>
      <li>Independent local team</li>
    </ul>
  );
}

export function ContactActions({ title = 'appliance repair' }: { title?: string }) {
  if (!contactReady) {
    return <p className="fs-disclaimer">Contact details are being updated.</p>;
  }
  return (
    <div className="fs-actions">
      <a href={phoneHref} className="fs-btn">
        <Phone size={18} /> Call {displayPhone}
      </a>
      {whatsappReady && (
        <a
          className="fs-btn fs-outline"
          href={whatsappHref(`Hello FixandSell, I need help with ${title}.`)}
        >
          <MessageCircle size={18} /> WhatsApp us
        </a>
      )}
    </div>
  );
}

export function Home() {
  return (
    <>
      <section className="fs-hero">
        <div className="fs-wrap fs-herogrid">
          <div className="fs-hero-copy">
            <span className="fs-eyebrow">Home Appliance Service · {business.area}</span>
            <h1>AC, fridge &amp; appliance repair at your doorstep</h1>
            <p>
              Speak directly with our team for repair visits, seasonal servicing, rentals, or
              second-hand appliance enquiries. Clear inspection fees and no work before you approve
              the quote.
            </p>
            <ContactActions />
            <a className="fs-textlink" href="#services">
              Browse repair services <ArrowRight size={16} />
            </a>
            <KeyFacts />
          </div>

          <div className="fs-hero-image">
            <Image
              src="/images/technician-service.jpg"
              fill
              preload={true}
              alt="Technician inspecting a split AC unit inside a home"
              sizes="(max-width: 850px) 100vw, 48vw"
            />
          </div>
        </div>
      </section>

      <section className="fs-section fs-wrap" id="services">
        <div className="fs-heading">
          <div>
            <h2>Repair services</h2>
            <p>Choose your appliance to view common faults and request a visit.</p>
          </div>
          <Link href="/services" className="fs-textlink">
            View all <ArrowRight size={16} />
          </Link>
        </div>
        <ServiceCards showHelpTile />
      </section>

      <section className="fs-section fs-linen">
        <div className="fs-wrap fs-bookgrid">
          <div>
            <span className="fs-eyebrow">How it works</span>
            <h2>Book a doorstep visit</h2>
            <p>
              Leave your appliance type and PIN code. We’ll reply on WhatsApp to confirm whether we
              cover your lane, available timing, and the inspection charge.
            </p>
            <ol className="fs-process">
              <li>
                <span className="fs-mono">01</span>
                <div>
                  <strong>Share the issue</strong>
                  <p>Pick your appliance, enter your 6-digit PIN code, and add a quick note.</p>
                </div>
              </li>
              <li>
                <span className="fs-mono">02</span>
                <div>
                  <strong>Confirm slot &amp; visit fee</strong>
                  <p>We reply with timing options and the inspection fee upfront.</p>
                </div>
              </li>
              <li>
                <span className="fs-mono">03</span>
                <div>
                  <strong>Approve the estimate first</strong>
                  <p>After checking the unit, we share the repair quote before starting any work.</p>
                </div>
              </li>
            </ol>
            <p className="fs-disclaimer">{disclaimer}</p>
          </div>

          <div className="fs-panel">
            <EnquiryForm />
          </div>
        </div>
      </section>

      <section className="fs-wrap fs-section">
        <div className="fs-heading">
          <div>
            <h2>Rentals &amp; used appliances</h2>
            <p>Stock changes week to week. Message or call us to check what is currently available.</p>
          </div>
        </div>
        <div className="fs-two">
          <Link href="/rentals" className="fs-feature">
            <div className="fs-feature-img">
              <Image
                src="/images/ac-split.jpg"
                fill
                alt="Wall-mounted split air conditioner"
                sizes="(max-width:700px) 100vw, 240px"
              />
            </div>
            <div className="fs-feature-body">
              <h3>Appliance rentals</h3>
              <p>Check available units, monthly rent, security deposit and servicing terms.</p>
              <span>
                Check availability <ArrowRight size={14} />
              </span>
            </div>
          </Link>

          <Link href="/refurbished" className="fs-feature">
            <div className="fs-feature-img">
              <Image
                src="/images/workshop-qc.jpg"
                fill
                alt="Appliance repair workbench and tools"
                sizes="(max-width:700px) 100vw, 240px"
              />
            </div>
            <div className="fs-feature-body">
              <h3>Buy or sell used appliances</h3>
              <p>Ask about available pre-owned units or share details to get a quote for yours.</p>
              <span>
                Enquire now <ArrowRight size={14} />
              </span>
            </div>
          </Link>
        </div>
      </section>
    </>
  );
}

export function RepairPage({ appliance: a }: { appliance: Appliance }) {
  return (
    <>
      <section className="fs-section fs-wrap">
        <div className="fs-crumb">
          <Link href="/">Home</Link>
          <ChevronRight size={14} />
          <Link href="/services">Repairs</Link>
          <ChevronRight size={14} />
          <span>{a.title}</span>
        </div>

        <div className="fs-herogrid">
          <div className="fs-hero-copy">
            <span className="fs-eyebrow">{business.area}</span>
            <h1>
              {a.title} in {business.area}
            </h1>
            <p>{a.description}</p>
            <ContactActions title={a.title} />
            <p className="fs-disclaimer">{disclaimer}</p>
            <KeyFacts />
          </div>

          <div className="fs-hero-image fs-detail-img">
            <Image
              src={a.image}
              fill
              preload={true}
              alt={`${a.title} at home`}
              sizes="(max-width:850px) 100vw, 48vw"
            />
          </div>
        </div>
      </section>

      <section className="fs-linen fs-section">
        <div className="fs-wrap fs-bookgrid">
          <div>
            <h2>Issues we commonly check</h2>
            <ul className="fs-issues">
              {a.issues.map((i) => (
                <li key={i}>
                  <Check size={16} />
                  <span>{i}</span>
                </li>
              ))}
            </ul>
            <h3>How charges work</h3>
            <p>
              Ask about the visit or inspection fee when you message us. Final repair cost depends
              on the actual fault and any spare parts needed. We always share the quote before
              starting work.
            </p>
            <Link className="fs-textlink" href="/policies/terms-and-conditions">
              Service charges &amp; terms <ArrowRight size={15} />
            </Link>
          </div>

          <div className="fs-panel">
            <EnquiryForm initial={a.title} />
          </div>
        </div>
      </section>

      <section className="fs-section fs-wrap">
        <div className="fs-heading">
          <h2>Other repairs</h2>
        </div>
        <ServiceCards excludeSlug={a.slug} />
      </section>
    </>
  );
}

export function ServicesPage() {
  return (
    <section className="fs-section fs-wrap">
      <div className="fs-heading">
        <div>
          <span className="fs-eyebrow">{business.area}</span>
          <h1>Home appliance repairs</h1>
          <p>Select an appliance below to see common faults or book a visit.</p>
        </div>
      </div>
      <ServiceCards showHelpTile />
      <div className="fs-help">
        <h2>Prefer to speak directly?</h2>
        <p>Call or message us with your appliance model and PIN code.</p>
        <ContactActions />
      </div>
    </section>
  );
}

export function EnquiryPage({ kind }: { kind: 'rentals' | 'refurbished' | 'contact' }) {
  const rental = kind === 'rentals';
  const contact = kind === 'contact';
  return (
    <section className="fs-section fs-wrap">
      <div className="fs-bookgrid">
        <div>
          <span className="fs-eyebrow">{business.area}</span>
          <h1>
            {contact
              ? 'Contact FixandSell'
              : rental
                ? 'Appliance rentals'
                : 'Buy or sell used appliances'}
          </h1>
          <p>
            {contact
              ? 'Reach out about repair bookings, charges, an ongoing job, or feedback.'
              : rental
                ? 'Call or message to check current stock, monthly rent, deposit, delivery and servicing terms.'
                : 'Ask what pre-owned units are available right now, or share photos and details for a quote on your appliance.'}
          </p>
          <ContactActions title={kind} />

          {contact ? (
            <div className="fs-details-box">
              <h3>Business details</h3>
              <dl>
                <dt>Address</dt>
                <dd>{business.address}</dd>
                <dt>GSTIN</dt>
                <dd className="fs-mono">{business.gst}</dd>
                <dt>Service area</dt>
                <dd>{business.area}</dd>
                {business.hours && (
                  <>
                    <dt>Hours</dt>
                    <dd>{business.hours}</dd>
                  </>
                )}
                {business.email && (
                  <>
                    <dt>Email</dt>
                    <dd>
                      <a href={`mailto:${business.email}`}>{business.email}</a>
                    </dd>
                  </>
                )}
              </dl>

              <h3>Share feedback</h3>
              <p>Used our service recently? Let us know how it went.</p>
              {business.reviewUrl ? (
                <a className="fs-btn fs-outline" href={business.reviewUrl}>
                  Write a Google review
                </a>
              ) : whatsappReady ? (
                <a
                  className="fs-textlink"
                  href={whatsappHref('Hello FixandSell, I would like to share feedback on my service.')}
                >
                  Share feedback on WhatsApp <ArrowRight size={15} />
                </a>
              ) : contactReady ? (
                <a className="fs-textlink" href={phoneHref}>
                  Share feedback by phone
                </a>
              ) : null}
            </div>
          ) : (
            <p className="fs-disclaimer">
              This is an enquiry only, not an online order. Please confirm unit condition, total
              charges, and terms in writing before making any payment.
            </p>
          )}
        </div>

        <div className="fs-panel">
          <EnquiryForm
            initial={
              contact
                ? 'General enquiry'
                : rental
                  ? 'Appliance rental'
                  : 'Buy or sell used appliance'
            }
          />
        </div>
      </div>
    </section>
  );
}
