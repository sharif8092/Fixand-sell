import Link from 'next/link';
import {
  ArrowRight,
  Phone,
  MessageCircle,
  Check,
  ChevronRight,
  MapPin,
  Clock,
  Headphones,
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
import { ApplianceArt, type ArtVariant } from './ApplianceArt';

function BrandMark() {
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="fs-mark-svg"
    >
      <rect width="40" height="40" rx="11" fill="#2563EB" />
      <path d="M10.5 11H24V15H14.8V18.3H21.8V22.2H14.8V29H10.5V11Z" fill="#FFFFFF" />
      <circle cx="27.5" cy="25.8" r="3.6" fill="#F97316" />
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
            <Link href="/" className="fs-logo" aria-label="FixandSell home">
              <BrandMark />
              <span className="fs-wordmark">
                <strong>
                  Fix<em>and</em>Sell
                </strong>
                <small>{business.area}</small>
              </span>
            </Link>
            <p className="fs-foot-desc">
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
          <span className="fs-foot-note">{disclaimer}</span>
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
          <ApplianceArt variant={a.slug as ArtVariant} size="card" />
          <div className="fs-service-copy">
            <h3>{a.title}</h3>
            <p>{a.short}</p>
            <span className="fs-card-link">
              View service <ArrowRight size={14} />
            </span>
          </div>
        </Link>
      ))}
      {showHelpTile && (
        <Link className="fs-service fs-service-help" href="/contact">
          <div className="fs-help-icon">
            <Headphones size={26} />
          </div>
          <span className="fs-pill-warm">Need advice?</span>
          <h3>Ask before you book</h3>
          <p>
            Tell us the sound, leak or issue you’re seeing and we’ll let you know what it needs.
          </p>
          <span className="fs-card-link">
            Talk to our team <ArrowRight size={14} />
          </span>
        </Link>
      )}
    </div>
  );
}

function KeyFacts() {
  return (
    <ul className="fs-facts">
      <li>
        <Check size={14} /> Estimate shared first
      </li>
      <li>
        <Check size={14} /> GST invoice
      </li>
      <li>
        <Check size={14} /> Independent team
      </li>
    </ul>
  );
}

export function ContactActions({
  title = 'appliance repair',
  bookAnchor = false,
}: {
  title?: string;
  bookAnchor?: boolean;
}) {
  if (!contactReady) {
    return <p className="fs-disclaimer">Contact details are being updated.</p>;
  }
  return (
    <div className="fs-actions">
      {bookAnchor ? (
        <a href="#book" className="fs-btn fs-btn-accent">
          Book a Repair
        </a>
      ) : (
        <a href={phoneHref} className="fs-btn fs-btn-accent">
          <Phone size={18} /> Call {displayPhone}
        </a>
      )}
      {whatsappReady && (
        <a
          className="fs-btn"
          href={whatsappHref(`Hello FixandSell, I need help with ${title}.`)}
        >
          <MessageCircle size={18} /> WhatsApp Us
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
            <span className="fs-eyebrow">Expert Appliance Care</span>
            <h1>
              Doorstep Repairs.
              <br />
              <span>Honest Pricing.</span>
            </h1>
            <p>
              AC, fridge, washing machine, microwave and RO servicing across {business.area}.
              Clear inspection fees and a written quote before any work begins.
            </p>
            <ContactActions bookAnchor />
            <KeyFacts />
          </div>

          <div className="fs-hero-visual">
            <ApplianceArt variant="washing-machine-repair" size="hero" />
          </div>
        </div>
      </section>

      <section className="fs-section fs-wrap" id="services">
        <div className="fs-heading">
          <div>
            <span className="fs-eyebrow">Repair Services</span>
            <h2>Pick what needs fixing</h2>
            <p>Choose an appliance to see common faults and request a home visit.</p>
          </div>
          <Link href="/services" className="fs-textlink">
            View all <ArrowRight size={16} />
          </Link>
        </div>
        <ServiceCards showHelpTile />
      </section>

      <section className="fs-section fs-surface" id="book">
        <div className="fs-wrap fs-bookgrid">
          <div>
            <span className="fs-eyebrow">How It Works</span>
            <h2>Book a doorstep visit</h2>
            <p>
              Share your appliance type and PIN code. We reply on WhatsApp with coverage, slot
              options, and the inspection charge.
            </p>
            <ol className="fs-process">
              <li>
                <span className="fs-step-num fs-mono">01</span>
                <div>
                  <strong>Share the issue</strong>
                  <p>Pick your appliance, enter your 6-digit PIN code, and add a quick note.</p>
                </div>
              </li>
              <li>
                <span className="fs-step-num fs-step-warm fs-mono">02</span>
                <div>
                  <strong>Confirm slot &amp; fee</strong>
                  <p>We reply with timing options and the inspection charge upfront.</p>
                </div>
              </li>
              <li>
                <span className="fs-step-num fs-mono">03</span>
                <div>
                  <strong>Approve the estimate</strong>
                  <p>After diagnosis, we share the quote before starting any repair work.</p>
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
            <span className="fs-eyebrow">More Options</span>
            <h2>Rentals &amp; used appliances</h2>
            <p>Availability changes every week. Message or call us to check current units.</p>
          </div>
        </div>
        <div className="fs-two">
          <Link href="/rentals" className="fs-feature">
            <ApplianceArt variant="rentals" size="tile" />
            <div className="fs-feature-body">
              <h3>Appliance rentals</h3>
              <p>Check available units, monthly rent, security deposit and servicing terms.</p>
              <span className="fs-card-link">
                Check availability <ArrowRight size={14} />
              </span>
            </div>
          </Link>

          <Link href="/refurbished" className="fs-feature">
            <ApplianceArt variant="refurbished" size="tile" />
            <div className="fs-feature-body">
              <h3>Buy or sell used appliances</h3>
              <p>Ask about available pre-owned units or get a quote for your old appliance.</p>
              <span className="fs-card-link">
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
      <section className="fs-hero">
        <div className="fs-wrap">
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
                {a.title}
                <br />
                <span>in {business.area}</span>
              </h1>
              <p>{a.description}</p>
              <ContactActions title={a.title} />
              <KeyFacts />
            </div>

            <div className="fs-hero-visual">
              <ApplianceArt variant={a.slug as ArtVariant} size="hero" />
            </div>
          </div>
        </div>
      </section>

      <section className="fs-surface fs-section" id="book">
        <div className="fs-wrap fs-bookgrid">
          <div>
            <span className="fs-eyebrow">Common Faults</span>
            <h2>Issues we commonly check</h2>
            <ul className="fs-issues">
              {a.issues.map((i) => (
                <li key={i}>
                  <span className="fs-issue-dot">
                    <Check size={14} />
                  </span>
                  <span>{i}</span>
                </li>
              ))}
            </ul>
            <h3>How charges work</h3>
            <p>
              Ask about the visit or inspection fee when you message us. Final repair cost depends
              on the fault and any spare parts needed, and we share the estimate before work starts.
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
          <div>
            <span className="fs-eyebrow">Explore More</span>
            <h2>Other repairs</h2>
          </div>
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
          <p>Select an appliance below to see common faults or book a doorstep visit.</p>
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
                : 'Ask what pre-owned units are available right now, or share details for a quote on your appliance.'}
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
                  href={whatsappHref(
                    'Hello FixandSell, I would like to share feedback on my service.',
                  )}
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
              This is an enquiry only, not an online order. Confirm unit condition, total charges,
              and terms in writing before making any payment.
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
