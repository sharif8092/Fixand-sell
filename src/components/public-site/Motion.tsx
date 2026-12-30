'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Pause, Play, PhoneCall, MessageCircle, Share2 } from 'lucide-react';
import { business, contactReady, phoneHref, whatsappHref, whatsappReady } from './site-data';

/* 1. Top Scroll Progress Bar */
export function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? Math.min(100, (window.scrollY / scrollable) * 100) : 0);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <div className="fs-progress" aria-hidden="true">
      <div style={{ width: `${progress}%` }} />
    </div>
  );
}

/* 2. Intersection-Observer Scroll Reveal */
export function ScrollReveal({
  children,
  className = '',
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches || !ref.current || typeof IntersectionObserver === 'undefined') return;
    if (ref.current.getBoundingClientRect().top <= window.innerHeight + 60) return;
    setVisible(false);
    const el = ref.current;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.04, rootMargin: '0px 0px -16px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`fs-reveal ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

/* 3. Interactive 3-Scene 3D Appliance Hero Reel */
const HERO_SCENES = [
  {
    id: 'ac',
    step: '01',
    tab: 'Cooling',
    tabFull: 'AC & Cooling',
    image: '/images/3d/ac.jpg',
    alt: 'Split air conditioner indoor unit',
    href: '/ac-repair',
    label: 'AC Repair & Service',
  },
  {
    id: 'washer',
    step: '02',
    tab: 'Home',
    tabFull: 'Wash & Kitchen',
    image: '/images/3d/washer.jpg',
    alt: 'Front-load washing machine',
    href: '/washing-machine-repair',
    label: 'Washing Machine, Fridge & RO',
  },
  {
    id: 'used',
    step: '03',
    tab: 'Used',
    tabFull: 'Checked Units',
    image: '/images/3d/refurbished.jpg',
    alt: 'Checked used appliance with verification shield',
    href: '/refurbished',
    label: 'Rentals & Used Appliances',
  },
] as const;

export function HeroReel() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [sceneIdx, setSceneIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [reduced, setReduced] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, px: 0, py: 0 });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    if (mq.matches) setIsPlaying(false);
    const onChange = (e: MediaQueryListEvent) => {
      setReduced(e.matches);
      if (e.matches) setIsPlaying(false);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!isPlaying || reduced) return;
    const t = window.setInterval(() => setSceneIdx((i) => (i + 1) % HERO_SCENES.length), 3600);
    return () => window.clearInterval(t);
  }, [isPlaying, reduced]);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || window.matchMedia('(pointer: coarse)').matches || !stageRef.current) return;
    const r = stageRef.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ rx: -py * 4, ry: px * 5, px, py });
  };

  const reset = () => setTilt({ rx: 0, ry: 0, px: 0, py: 0 });
  const current = HERO_SCENES[sceneIdx];

  return (
    <div
      ref={stageRef}
      className="fs-reel-stage"
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={reduced ? undefined : { perspective: '1200px' }}
    >
      {/* Floating micro-chips on desktop */}
      <div
        aria-hidden="true"
        className="fs-chip fs-chip-a"
        style={
          reduced
            ? undefined
            : {
                transform: `translate3d(${(-tilt.px * 20).toFixed(1)}px, ${(-tilt.py * 14).toFixed(1)}px, 40px)`,
              }
        }
      >
        <span className="fs-dot-blue" />
        <span>AC · Fridge · Washer · RO</span>
      </div>

      <div
        aria-hidden="true"
        className="fs-chip fs-chip-b"
        style={
          reduced
            ? undefined
            : {
                transform: `translate3d(${(tilt.px * 22).toFixed(1)}px, ${(tilt.py * 14).toFixed(1)}px, 48px)`,
              }
        }
      >
        <span className="fs-dot-orange" />
        <span>Quote Before Work</span>
      </div>

      <div
        className="fs-reel-card"
        style={
          reduced
            ? undefined
            : {
                transform: `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
                transformStyle: 'preserve-3d',
              }
        }
      >
        <button
          type="button"
          className="fs-reel-play"
          onClick={() => setIsPlaying((p) => !p)}
          aria-label={isPlaying ? 'Pause showcase' : 'Play showcase'}
        >
          {isPlaying ? <Pause size={13} /> : <Play size={13} />}
        </button>

        <div className="fs-reel-view">
          {HERO_SCENES.map((s, idx) => (
            <Image
              key={s.id}
              src={s.image}
              alt={idx === sceneIdx ? s.alt : ''}
              aria-hidden={idx !== sceneIdx}
              fill
              preload={idx === 0}
              sizes="(max-width: 960px) 100vw, 560px"
              className={idx === sceneIdx ? 'is-active' : ''}
            />
          ))}
          <span className="fs-reel-badge fs-mono">
            {current.step} / 03
          </span>
          <Link href={current.href} className="fs-reel-go" aria-label={current.label}>
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="fs-reel-tabs" role="tablist" aria-label="Service showcase">
          {HERO_SCENES.map((s, idx) => {
            const active = idx === sceneIdx;
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={active ? 'is-active' : ''}
                onClick={() => {
                  setSceneIdx(idx);
                  setIsPlaying(false);
                }}
              >
                <span className="fs-reel-thumb">
                  <Image src={s.image} alt="" fill sizes="32px" />
                </span>
                <span className="fs-reel-tab-text">
                  <small className="fs-mono">{s.step}</small>
                  <strong className="fs-tab-sm">{s.tab}</strong>
                  <strong className="fs-tab-lg">{s.tabFull}</strong>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* 4. Scroll-Driven 3 Easy Steps Timeline */
const STEPS = [
  {
    num: '01',
    title: 'Share the Issue',
    desc: 'Pick your appliance and send your 6-digit PIN code on WhatsApp or call us.',
    image: '/images/3d/ac.jpg',
    alt: 'Step 1: Select your appliance issue',
  },
  {
    num: '02',
    title: 'Doorstep Check-Up',
    desc: 'We confirm your visit slot and inspection fee upfront before heading out.',
    image: '/images/3d/washer.jpg',
    alt: 'Step 2: Technician inspects your appliance at home',
  },
  {
    num: '03',
    title: 'Approve & Fix',
    desc: 'We share the repair estimate first. Work begins only after your approval.',
    image: '/images/3d/refurbished.jpg',
    alt: 'Step 3: Approve the quote and get your service invoice',
  },
] as const;

export function StepTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const raw = (vh * 0.85 - rect.top) / (vh * 0.5);
      setProgress(Math.min(1, Math.max(0, raw)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const dashOffset = 100 - progress * 100;

  return (
    <div ref={ref} className="fs-timeline">
      <div className="fs-timeline-line" aria-hidden="true">
        <svg viewBox="0 0 100 12" preserveAspectRatio="none">
          <line
            x1="0"
            y1="6"
            x2="100"
            y2="6"
            stroke="#CBD5E1"
            strokeWidth="2"
            strokeDasharray="3 3"
            vectorEffect="non-scaling-stroke"
          />
          <line
            x1="0"
            y1="6"
            x2="100"
            y2="6"
            stroke="#2563EB"
            strokeWidth="3"
            strokeLinecap="round"
            pathLength="100"
            strokeDasharray="100"
            strokeDashoffset={dashOffset}
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>

      <div className="fs-steps-grid">
        {STEPS.map((s, idx) => {
          const threshold = idx === 0 ? 0.08 : idx === 1 ? 0.45 : 0.8;
          const active = progress >= threshold;
          return (
            <div key={s.num} className={`fs-step-card-wrap ${active ? 'is-active' : ''}`}>
              <span className="fs-step-pill fs-mono">STEP {s.num}</span>
              <article className="fs-step-card">
                <div className={`fs-step-art ${idx === 2 ? 'is-warm' : ''}`}>
                  <Image src={s.image} alt={s.alt} fill sizes="(max-width: 768px) 100vw, 280px" />
                </div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </article>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* 5. Share Helper & Desktop Floating Quick-Action Bubbles */
export function useShareSite() {
  const [copied, setCopied] = useState(false);
  async function share() {
    const url = typeof window !== 'undefined' ? window.location.href : business.site;
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({ title: business.name, url });
        return;
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.prompt('Copy this link to share FixandSell', url);
    }
  }
  return { share, copied };
}

export function FloatingActions() {
  const { share, copied } = useShareSite();
  if (!contactReady) return null;
  return (
    <>
      <div className="fs-fab" aria-label="Quick contact actions">
        <button type="button" onClick={share} className="fs-fab-btn is-blue" aria-label="Share FixandSell">
          <Share2 size={20} />
        </button>
        {whatsappReady && (
          <a
            href={whatsappHref('Hello FixandSell, I need appliance repair.')}
            target="_blank"
            rel="noopener noreferrer"
            className="fs-fab-btn is-green"
            aria-label="WhatsApp FixandSell"
          >
            <MessageCircle size={22} />
          </a>
        )}
        <a href={phoneHref} className="fs-fab-btn is-orange" aria-label="Call FixandSell">
          <PhoneCall size={20} />
        </a>
      </div>
      {copied && (
        <div role="status" className="fs-toast">
          Link copied
        </div>
      )}
    </>
  );
}
