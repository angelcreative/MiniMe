import React, { useEffect, useState } from 'react';
import { SoundToggle } from '../components/SoundToggle';
import { bindLandingSounds } from './sounds';
import { Mark } from '../components/Mark';
import { Picker } from '../components/Picker';
import boyFace from './assets/boy.svg';
import girlFace from './assets/girl.svg';
import heroArt from './assets/hero.svg';
import priceArt from './assets/price.svg';
import privacyArt from './assets/privacy.svg';
import meetArt from './assets/step-meet.svg';
import pickArt from './assets/step-pick.svg';
import uploadArt from './assets/step-upload.svg';
import './landing.css';

/** The app itself: photos, checkout and portrait. */
const APP_HREF = '/app';

/* ── Small parts ──────────────────────────────────────────────────────────── */

/** MiniMe's own line icons, on a 256 grid. */
const GLYPHS = {
  arrow: <path d="M40 128h176M144 56l72 72-72 72" />,
  check: <path d="M40 136l48 48L216 72" />,
  parents: (
    <>
      <circle cx="88" cy="96" r="40" />
      <circle cx="176" cy="104" r="32" />
      <path d="M24 200c8-36 34-56 64-56s56 20 64 56M160 164c20-6 48 4 68 36" />
    </>
  ),
  coin: (
    <>
      <circle cx="100" cy="128" r="68" />
      <path d="M156 68a68 68 0 0 1 0 120M76 116h1M124 116h1M80 152c10 10 30 10 40 0" />
    </>
  ),
  portrait: (
    <>
      <rect x="32" y="32" width="192" height="192" rx="24" />
      <circle cx="128" cy="108" r="36" />
      <path d="M64 200c14-30 36-44 64-44s50 14 64 44" />
    </>
  ),
  noPhoto: (
    <>
      <path d="M88 40h112a16 16 0 0 1 16 16v112M216 216H56a16 16 0 0 1-16-16V72M40 184l56-56 36 36" />
      <circle cx="156" cy="92" r="16" />
      <path d="M40 40l176 176" />
    </>
  ),
  lock: (
    <>
      <rect x="40" y="104" width="176" height="112" rx="16" />
      <path d="M88 104V72a40 40 0 0 1 80 0v32" />
      <circle cx="128" cy="160" r="12" />
    </>
  ),
  plus: (
    <>
      <circle cx="128" cy="128" r="88" />
      <path d="M96 128h64M128 96v64" />
    </>
  ),
} satisfies Record<string, React.ReactNode>;

type GlyphName = keyof typeof GLYPHS;

function Glyph({
  name,
  size = 22,
  weight = 16,
}: {
  name: GlyphName;
  size?: number;
  weight?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 256 256"
      fill="none"
      stroke="currentColor"
      strokeWidth={weight}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {GLYPHS[name]}
    </svg>
  );
}

function ToyButton({
  href,
  color = 'yellow',
  size,
  children,
  ...props
}: {
  href: string;
  color?: 'yellow' | 'pink';
  size?: 'small' | 'large';
  children: React.ReactNode;
  'aria-label'?: string;
}) {
  const className = ['mm-btn', color === 'pink' && 'mm-btn--pink', size && `mm-btn--${size}`]
    .filter(Boolean)
    .join(' ');
  return (
    <a {...props} href={href} className={className}>
      {children}
    </a>
  );
}

/* ── Content ──────────────────────────────────────────────────────────────── */

type Child = 'boy' | 'girl';

const CHILDREN: Record<Child, { src: string; alt: string; label: string }> = {
  boy: {
    src: '/demo/child-boy.jpg',
    alt: 'Example portrait of a boy at age five',
    label: 'Your boy, at age five',
  },
  girl: {
    src: '/demo/child-girl.jpg',
    alt: 'Example portrait of a girl at age five',
    label: 'Your girl, at age five',
  },
};

const PICKS: { id: Child; label: string; face: string }[] = [
  { id: 'boy', label: 'Boy', face: boyFace },
  { id: 'girl', label: 'Girl', face: girlFace },
];

const STEPS: { art: string; alt: string; glyph: GlyphName; title: string; body: string }[] = [
  {
    art: uploadArt,
    alt: 'A woman at a laptop uploading a photo, on a lilac pastel shape',
    glyph: 'parents',
    title: 'Add one photo of each parent',
    body: 'Clear and front-facing, from your library or your camera. JPG, PNG or WebP up to 15 MB.',
  },
  {
    art: pickArt,
    alt: 'The smiling faces of a girl with braids and a boy with short hair, on a yellow pastel shape',
    glyph: 'coin',
    title: 'Pick boy or girl, pay €1',
    body: 'Secure checkout by Stripe — card, Apple Pay or Google Pay. A short quiz keeps you company while we blend the features.',
  },
  {
    art: meetArt,
    alt: 'A woman jumping with joy, on a mint pastel shape',
    glyph: 'portrait',
    title: 'Meet your MiniMe',
    body: 'Download it, share it with the family, or start again with new photos. Every portrait is labelled AI generated.',
  },
];

const PROMISES: { glyph: GlyphName; tint: string; title: string; body: string }[] = [
  {
    glyph: 'noPhoto',
    tint: 'var(--mm-blue)',
    title: "Photos aren't stored",
    body: 'Used once to paint the portrait, never saved on our servers.',
  },
  {
    glyph: 'lock',
    tint: 'var(--mm-yellow)',
    title: 'Payment by Stripe',
    body: 'Card details never touch MiniMe. One payment, one portrait.',
  },
  {
    glyph: 'plus',
    tint: 'var(--mm-mint)',
    title: 'No account, no subscription',
    body: 'Nothing to sign up for, nothing to cancel later.',
  },
  {
    glyph: 'portrait',
    tint: 'var(--mm-lilac)',
    title: 'Clearly labelled',
    body: 'Every portrait is marked AI generated. An illustration, not a prediction.',
  },
];

const QUESTIONS = [
  {
    question: 'Is this a real prediction?',
    answer:
      'No. MiniMe blends visible features from both photos into an artistic portrait. It is for fun, not a scientific or genetic prediction.',
  },
  {
    question: 'Which photos work best?',
    answer:
      'A clear, front-facing photo of each parent in good light. JPG, PNG or WebP up to 15 MB. On iPhone, export HEIC photos as JPG first.',
  },
  {
    question: 'How long does it take?',
    answer:
      'Usually 20–45 seconds after payment. Keep the tab open; the page continues on its own.',
  },
  {
    question: 'What if the payment is cancelled or fails?',
    answer:
      'Nothing is charged and you can try again whenever you like. If a paid generation fails, you can retry without paying twice.',
  },
  {
    question: 'Do you keep our photos or the portrait?',
    answer: 'No. Photos are used once and are not stored. Download the result to keep it.',
  },
];

const HERO_FACTS = ['Ready in 20–45 s', 'Boy or girl', 'Photos never stored'];
const PRICE_FACTS = [
  'or $1.10 — one-time payment',
  'Boy or girl, your choice',
  'Download and share',
  'If it fails, retry without paying again',
];

/* ── Sections ─────────────────────────────────────────────────────────────── */

function Hero() {
  return (
    <section id="top" className="mm-wrap mm-hero">
      <div className="mm-hero-copy">
        <span className="mm-eyebrow">
          <svg width="16" height="16" viewBox="0 2 24 22" fill="#F9C4D2" stroke="#B18597" strokeWidth="2.5" aria-hidden="true">
            <path d="M12 21s-7-4.6-9.5-9A5.5 5.5 0 0 1 12 6.3 5.5 5.5 0 0 1 21.5 12C19 16.4 12 21 12 21Z" />
          </svg>
          AI family portrait
        </span>
        <h1>See who your little one might be.</h1>
        <p>
          Add a photo of each parent and MiniMe imagines your child at age five — a tender,
          hand-finished portrait, ready in under a minute. One euro. No account. Your photos are
          never kept.
        </p>
        <div className="mm-actions">
          <ToyButton href={APP_HREF}>
            Make our MiniMe
            <Glyph name="arrow" size={18} weight={24} />
          </ToyButton>
          <ToyButton href="#example" color="pink">
            See an example
          </ToyButton>
        </div>
        <ul className="mm-facts">
          {HERO_FACTS.map((fact) => (
            <li key={fact}>
              <Glyph name="check" size={18} weight={26} />
              {fact}
            </li>
          ))}
        </ul>
      </div>
      <div className="mm-hero-art">
        <img
          src={heroArt}
          alt="A couple celebrating with a heart above them, hand-drawn on a pink pastel shape"
        />
      </div>
    </section>
  );
}

function Example() {
  const [child, setChild] = useState<Child>('boy');
  const portrait = CHILDREN[child];

  return (
    <section id="example" className="mm-wrap mm-example">
      <div className="mm-card">
        <div className="mm-example-head">
          <div>
            <span className="mm-eyebrow">What to expect</span>
            <h2>Two faces in. One small face out.</h2>
            <p>
              We blend key features from both parents into a portrait at age five. Toggle to see
              both versions of the same family.
            </p>
          </div>
          <Picker<Child>
            label="Choose the child's gender for the example"
            value={child}
            onChange={setChild}
            options={PICKS}
          />
        </div>
        <div className="mm-sum">
          <figure>
            <img src="/demo/father.jpg" alt="Example of parent one" />
            <figcaption>Parent one</figcaption>
          </figure>
          <span className="mm-serif" aria-hidden="true">
            +
          </span>
          <figure>
            <img src="/demo/mother.jpg" alt="Example of parent two" />
            <figcaption>Parent two</figcaption>
          </figure>
          <span className="mm-serif" aria-hidden="true">
            =
          </span>
          <figure className="mm-child">
            <img src={portrait.src} alt={portrait.alt} />
            <span className="mm-ai">AI generated</span>
            <figcaption>{portrait.label}</figcaption>
          </figure>
        </div>
        <p className="mm-note">
          Example only. Portraits are artistic illustrations, not scientific predictions.
        </p>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="how" className="mm-how">
      <div className="mm-wrap">
        <div className="mm-centred">
          <span className="mm-eyebrow">How it works</span>
          <h2>Three steps. About a minute.</h2>
        </div>
        <div className="mm-steps">
          {STEPS.map((step, index) => (
            <article key={step.title} className="mm-card">
              <img src={step.art} alt={step.alt} />
              <span className="mm-eyebrow">
                <Glyph name={step.glyph} />
                Step {index + 1}
              </span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Privacy() {
  return (
    <section id="privacy" className="mm-wrap mm-privacy">
      <img src={privacyArt} alt="A man raising his palm beside a padlock, on a blue pastel shape" />
      <div>
        <span className="mm-eyebrow">Privacy first</span>
        <h2>Your faces are yours. We don't keep them.</h2>
        <div className="mm-promises">
          {PROMISES.map((promise) => (
            <div key={promise.title}>
              <span className="mm-promise-icon" style={{ background: promise.tint }}>
                <Glyph name={promise.glyph} />
              </span>
              <strong>{promise.title}</strong>
              <p>{promise.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Price() {
  return (
    <section id="price" className="mm-wrap mm-price">
      <div>
        <div className="mm-price-copy">
          <span className="mm-eyebrow">Price</span>
          <h2>One euro. One portrait.</h2>
          <div className="mm-price-row">
            <span className="mm-coin mm-serif">€1</span>
            <ul>
              {PRICE_FACTS.map((fact) => (
                <li key={fact}>
                  <Glyph name="check" size={16} weight={22} />
                  {fact}
                </li>
              ))}
            </ul>
          </div>
          <div className="mm-actions">
            <ToyButton href={APP_HREF}>Make our MiniMe</ToyButton>
            <span>Secure checkout by Stripe · card, Apple Pay, Google Pay</span>
          </div>
        </div>
        <img src={priceArt} alt="Two people high-fiving, on a peach pastel shape" />
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="mm-wrap mm-faq">
      <div>
        <span className="mm-eyebrow">FAQ</span>
        <h2>Questions parents ask.</h2>
      </div>
      <div>
        {QUESTIONS.map(({ question, answer }, index) => (
          <details key={question} className="mm-card mm-question" open={index === 0}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

/** The app reads this key on load, so it opens in Spanish. */
const rememberSpanish = () => {
  try {
    localStorage.setItem('minime_lang', 'es');
  } catch {
    /* ignore */
  }
};

export function Landing() {
  useEffect(() => bindLandingSounds(), []);
  return (
    <div className="mm-page">
      <header className="mm-wrap mm-header">
        <a href="#top" className="mm-logo">
          <Mark />
          <span className="mm-serif">MiniMe</span>
        </a>
        <nav className="mm-nav" aria-label="Primary">
          <a href="#example">Example</a>
          <a href="#how">Steps</a>
          <a href="#faq">FAQ</a>
        </nav>
        <div className="mm-header-actions">
          <SoundToggle />
          <ToyButton href={APP_HREF} size="small" aria-label="€1, make our MiniMe">
            €1
          </ToyButton>
        </div>
      </header>
      <main>
        <Hero />
        <Example />
        <HowItWorks />
        <Privacy />
        <Price />
        <Faq />
        <section className="mm-wrap mm-closing">
          <div className="mm-centred">
            <h2>Curious? It takes a minute and a euro.</h2>
            <p>Two photos, boy or girl, and a portrait you'll want to show everyone at dinner.</p>
            <ToyButton href={APP_HREF} size="large">
              Make our MiniMe for €1
            </ToyButton>
          </div>
        </section>
      </main>
      <footer className="mm-footer">
        <div className="mm-wrap">
          <div className="mm-actions">
            <span className="mm-logo">
              <Mark size={24} />
              <span className="mm-serif">MiniMe</span>
            </span>
            <span>· © 2026 · Portraits are AI generated</span>
          </div>
          <nav className="mm-nav" aria-label="Footer">
            <a href="#how">How it works</a>
            <a href="#privacy">Privacy</a>
            <a href="#faq">FAQ</a>
            <a href={APP_HREF} hrefLang="es" lang="es" onClick={rememberSpanish}>Español</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
