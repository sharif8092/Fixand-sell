import Link from 'next/link';
import {
  ArrowRight,
  Phone,
  PhoneCall,
  MessageCircle,
  Check,
  ChevronRight,
  MapPin,
  Clock,
  Receipt,
  ClipboardCheck,
  ShieldCheck,
  CalendarCheck,
  Wrench,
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
import { BrandMark, HeaderNav } from './HeaderNav';
import {
  FloatingActions,
  HeroReel,
  ScrollProgress,
  ScrollReveal,
  StepTimeline,
} from './Motion';

export function Header() {
  return <HeaderNav />;
}

export function Footer() {
  return (
    <>
      <footer className="fs-footer">
        <div className="fs-wrap">
          <div className="fs-footgrid">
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
                Independent home appliance repair, servicing, rentals and used appliance enquiries
                across {business.area}.
              </p>
              <p className="fs-foot-support">
                Support hours: <strong>{business.hours}</strong>
              </p>
              {whatsappReady && (
                <a
                  href={whatsappHref('Hello FixandSell, please call me back regarding an enquiry.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fs-callback-btn"
                >
                  <PhoneCall size={15} />
                  <span>Request a callback</span>
                </a>
              )}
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
              <h4>Registered office</h4>
              <address className="fs-foot-addr">{business.address}</address>
              <p className="fs-mono fs-foot-gst">GSTIN: {business.gst}</p>
              {contactReady && (
                <a className="fs-mono fs-foot-phone" href={phoneHref}>
                  {displayPhone}
                </a>
              )}
              {business.email && <a href={`mailto:${business.email}`}>{business.email}</a>}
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

          <div className="fs-footbottom">
            <span>© {new Date().getFullYear()} FixandSell.</span>
            <span className="fs-foot-note">{disclaimer}</span>
          </div>
        </div>
      </footer>

      <FloatingActions />

      {contactReady && (
        <div className="fs-mobilebar" aria-label="Quick mobile actions">
          <Link href="/#book" className="fs-mobile-main">
            <CalendarCheck size={16} />
            <span>Book a Repair</span>
          </Link>
          <a
            href={
              whatsappReady
                ? whatsappHref('Hello FixandSell, I need appliance repair.')
                : phoneHref
            }
            target={whatsappReady ? '_blank' : undefined}
            rel={whatsappReady ? 'noopener noreferrer' : undefined}
            className="fs-mobile-icon"
            aria-label={whatsappReady ? 'WhatsApp FixandSell' : 'Call FixandSell'}
          >
            {whatsappReady ? <MessageCircle size={18} /> : <Phone size={18} />}
          </a>
          <a href={phoneHref} className="fs-mobile-icon" aria-label="Call FixandSell">
            <Phone size={18} />
          </a>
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
      {list.map((a, idx) => (
        <ScrollReveal key={a.slug} delay={idx * 45} className="fs-card-slot">
          <Link className="fs-service" href={`/${a.slug}`}>
            <ApplianceArt variant={a.slug as ArtVariant} size="card" />
            <div className="fs-service-copy">
              <h3>{a.title}</h3>
              <p>{a.short}</p>
              <span className="fs-card-link">
                View service <ArrowRight size={14} />
              </span>
            </div>
          </Link>
        </ScrollReveal>
      ))}
      {showHelpTile && (
        <ScrollReveal delay={list.length * 45} className="fs-card-slot">
          <Link className="fs-service fs-service-help" href="/contact">
            <div className="fs-help-top">
              <div className="fs-help-icon">
                <Headphones size={26} />
              </div>
              <span className="fs-pill-warm">Need advice?</span>
              <h3>Ask before you book</h3>
              <p>
                Tell us the sound, leak or issue you’re seeing and we’ll guide you on the next step.
              </p>
            </div>
            <span className="fs-card-link">
              Talk to our team <ArrowRight size={14} />
            </span>
          </Link>
        </ScrollReveal>
      )}
    </div>
  );
}

function KeyFacts() {
  return (
    <div className="fs-hero-facts">
      <div>
        <ClipboardCheck size={16} aria-hidden="true" />
        <span>Quote First</span>
      </div>
      <div>
        <Receipt size={16} aria-hidden="true" />
        <span>GST Invoice</span>
      </div>
      <div>
        <Clock size={16} aria-hidden="true" />
        <span>{business.hours}</span>
      </div>
    </div>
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
          <CalendarCheck size={18} />
          <span>Book a Repair</span>
          <ArrowRight size={16} />
        </a>
      ) : (
        <a href={phoneHref} className="fs-btn fs-btn-accent">
          <Phone size={18} /> Call {displayPhone}
        </a>
      )}
      {whatsappReady ? (
        <a
          className="fs-btn fs-outline"
          href={whatsappHref(`Hello FixandSell, I need help with ${title}.`)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle size={18} /> WhatsApp Us
        </a>
      ) : (
        <a href="#services" className="fs-btn fs-outline">
          View Services <ArrowRight size={16} />
        </a>
      )}
    </div>
  );
}

const HIGHLIGHTS = [
  {
    icon: ClipboardCheck,
    num: '01',
    badge: 'Upfront',
    title: 'Quote Before Work',
    desc: 'We diagnose the fault first and share the estimate. Repairs start only when you approve.',
  },
  {
    icon: Receipt,
    num: '02',
    badge: 'GST Ready',
    title: 'Proper Service Invoice',
    desc: 'Every completed job comes with a documented bill covering labour, parts and any warranty.',
  },
  {
    icon: Wrench,
    num: '03',
    badge: 'Multi-Brand',
    title: 'Independent Local Team',
    desc: 'We service split & window ACs, fridges, washers, microwaves and RO units across brands.',
  },
  {
    icon: Clock,
    num: '04',
    badge: '7 Days',
    title: 'Daily NCR Support',
    desc: 'Reach our team directly from 8 AM to 8 PM on call or WhatsApp for scheduling and updates.',
  },
] as const;

const FAQS = [
  [
    'Is sending the enquiry form a confirmed booking?',
    'No. The form opens a pre-filled WhatsApp chat with your details. Your visit is confirmed only after our team replies with an available time slot and inspection fee.',
  ],
  [
    'How much is the visit or inspection charge?',
    'Visit charges depend on the appliance and area. Ask when you message or call us, and we will share the inspection fee before dispatching a technician.',
  ],
  [
    'Do I get a quote before repair work starts?',
    'Yes. After checking the appliance, we share the estimated repair and spare-part cost. No paid repair proceeds without your approval.',
  ],
  [
    'Which appliances and brands do you service?',
    'We handle AC, refrigerator, washing machine, microwave oven and RO water purifier service enquiries as an independent provider. We are not authorized by or affiliated with any manufacturer.',
  ],
  [
    'How do rentals and used appliance enquiries work?',
    'Stock changes regularly. Call or WhatsApp us to check available models, condition, deposit or price, delivery details and written warranty terms before paying.',
  ],
] as const;

export function Home() {
  return (
    <>
      <ScrollProgress />

      {/* 1. Soft-Blue Hero + Interactive 3D Appliance Reel */}
      <section className="fs-hero">
        <div className="fs-orb fs-orb-a" aria-hidden="true" />
        <div className="fs-orb fs-orb-b" aria-hidden="true" />
        <div className="fs-wrap fs-herogrid">
          <ScrollReveal className="fs-hero-copy">
            <span className="fs-eyebrow">Expert Appliance Care · {business.area}</span>
            <h1>
              Doorstep Repairs.
              <br />
              <span>Honest Pricing.</span>
            </h1>
            <p>
              AC, fridge, washing machine, microwave and RO servicing across {business.area}.
              Written quote before work starts and a proper GST invoice on every job.
            </p>
            <ContactActions bookAnchor />
            <KeyFacts />
          </ScrollReveal>

          <ScrollReveal delay={90} className="fs-hero-reel-col">
            <HeroReel />
          </ScrollReveal>
        </div>
      </section>

      {/* 2. What We Repair — 3D Product Card Grid */}
      <section className="fs-section fs-bg-white fs-border-b" id="services">
        <div className="fs-wrap">
          <ScrollReveal className="fs-heading">
            <div>
              <h2>What We Repair</h2>
              <p>Select your appliance to view common faults and request a doorstep visit.</p>
            </div>
            <Link href="/services" className="fs-textlink">
              View All Services <ArrowRight size={16} />
            </Link>
          </ScrollReveal>
          <ServiceCards showHelpTile />
        </div>
      </section>

      {/* 3. Scroll-Driven 3 Easy Steps Timeline */}
      <section className="fs-section fs-bg-soft fs-border-b">
        <div className="fs-wrap">
          <ScrollReveal className="fs-heading-center">
            <h2>3 Easy Steps</h2>
            <p>Share your issue, confirm your slot, and approve the estimate before any repair.</p>
          </ScrollReveal>
          <StepTimeline />
        </div>
      </section>

      {/* 4. Why FixandSell + Quick Service Enquiry Split */}
      <section className="fs-section fs-bg-white fs-border-b" id="book">
        <div className="fs-wrap fs-split">
          <div>
            <ScrollReveal>
              <span className="fs-eyebrow">
                <ShieldCheck size={14} /> Why FixandSell
              </span>
              <h2>Clear service from call to invoice</h2>
              <p className="fs-split-sub">
                Direct local coordination with transparent estimates, GST billing, and zero online
                prepayment surprises.
              </p>
            </ScrollReveal>

            <div className="fs-highlights-grid">
              {HIGHLIGHTS.map((h, idx) => {
                const Icon = h.icon;
                return (
                  <ScrollReveal key={h.num} delay={idx * 60}>
                    <article className="fs-highlight">
                      <div className="fs-highlight-top">
                        <span className={`fs-hl-icon ${idx % 2 === 1 ? 'is-warm' : ''}`}>
                          <Icon size={20} />
                        </span>
                        <span className="fs-hl-badge fs-mono">{h.badge}</span>
                      </div>
                      <h3>{h.title}</h3>
                      <p>{h.desc}</p>
                    </article>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>

          <ScrollReveal delay={80} className="fs-panel-col">
            <div className="fs-panel">
              <EnquiryForm />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 5. Rentals & Used Appliances + Service Area Strip */}
      <section className="fs-section fs-bg-soft fs-border-b">
        <div className="fs-wrap">
          <ScrollReveal className="fs-heading">
            <div>
              <h2>Rentals &amp; Used Appliances</h2>
              <p>Availability changes week to week. Message or call us to check current stock.</p>
            </div>
          </ScrollReveal>

          <div className="fs-two">
            <ScrollReveal delay={40}>
              <Link href="/rentals" className="fs-feature">
                <ApplianceArt variant="rentals" size="tile" />
                <div className="fs-feature-body">
                  <span className="fs-eyebrow fs-eyebrow-sm">Seasonal &amp; Monthly</span>
                  <h3>Appliance rentals</h3>
                  <p>Check available units, monthly rent, security deposit and servicing terms.</p>
                  <span className="fs-card-link">
                    Check availability <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            </ScrollReveal>

            <ScrollReveal delay={90}>
              <Link href="/refurbished" className="fs-feature">
                <ApplianceArt variant="refurbished" size="tile" />
                <div className="fs-feature-body">
                  <span className="fs-pill-warm">Buy or Sell</span>
                  <h3>Used appliances</h3>
                  <p>Ask about available pre-owned units or share details for a valuation quote.</p>
                  <span className="fs-card-link">
                    Enquire now <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={120}>
            <div className="fs-area-bar">
              <span className="fs-area-lead">
                <span className="fs-live-dot" aria-hidden="true" />
                <span>{business.area}</span>
              </span>
              <span className="fs-area-pill">
                <MapPin size={13} aria-hidden="true" />
                <span>Hari Nagar Part-2, New Delhi 110044</span>
              </span>
              <span className="fs-area-pill">
                <Clock size={13} aria-hidden="true" />
                <span>{business.hours}</span>
              </span>
              {contactReady && (
                <a href={phoneHref} className="fs-area-call fs-mono">
                  <Phone size={13} />
                  <span>{displayPhone}</span>
                </a>
              )}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 6. FAQ Accordion — Before Your Visit */}
      <section className="fs-section fs-bg-white" aria-labelledby="faq-heading">
        <div className="fs-wrap fs-faq-grid">
          <ScrollReveal>
            <h2 id="faq-heading">Before your visit</h2>
            <p className="fs-faq-sub">
              Not sure what’s wrong? Send a quick photo or short description on WhatsApp and ask our
              team.
            </p>
            {whatsappReady && (
              <a
                href={whatsappHref('Hello FixandSell, I have a question about my appliance.')}
                target="_blank"
                rel="noopener noreferrer"
                className="fs-faq-btn"
              >
                <MessageCircle size={16} />
                <span>Ask on WhatsApp</span>
                <ArrowRight size={15} />
              </a>
            )}
          </ScrollReveal>

          <ScrollReveal delay={60}>
            <div className="fs-faq-list">
              {FAQS.map(([q, a]) => (
                <details key={q} className="fs-faq-item">
                  <summary>
                    <span>{q}</span>
                    <span className="fs-faq-plus" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </ScrollReveal>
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

      <section className="fs-bg-soft fs-section fs-border-b" id="book">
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

      <section className="fs-section fs-bg-white">
        <div className="fs-wrap">
          <div className="fs-heading">
            <div>
              <span className="fs-eyebrow">Explore More</span>
              <h2>Other repairs</h2>
            </div>
          </div>
          <ServiceCards excludeSlug={a.slug} />
        </div>
      </section>
    </>
  );
}

export function ServicesPage() {
  return (
    <section className="fs-section fs-bg-white">
      <div className="fs-wrap">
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
      </div>
    </section>
  );
}

export function EnquiryPage({ kind }: { kind: 'rentals' | 'refurbished' | 'contact' }) {
  const rental = kind === 'rentals';
  const contact = kind === 'contact';
  return (
    <section className="fs-section fs-bg-white">
      <div className="fs-wrap fs-bookgrid">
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
