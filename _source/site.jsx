/* global React, TweaksPanel, useTweaks, TweakSection, TweakColor, TweakRadio, TweakToggle, TweakSlider */
// Betterer — Midnight Indie, standalone site with subtle reveal motion + tweaks.

const { useEffect, useRef } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": "midnight",
  "dense": false
} /*EDITMODE-END*/;

// Palette presets — each is a partial CSS-variable override map.
const PALETTES = {
  midnight: {
    label: 'midnight',
    swatch: ['#0e1822', '#f6f3ec', '#d9c290'],
    vars: {
      '--bg-top': '#0e1822',
      '--bg-bot': '#f6f3ec',
      '--on-dark': '#ecebe2',
      '--on-dark-soft': '#a8b3bd',
      '--on-dark-quiet': '#6d7a86',
      '--ink': '#11202b',
      '--ink-soft': '#3a4953',
      '--muted': '#5e6f7a',
      '--rule': '#e0dccf',
      '--accent': '#d9c290',
      '--teal': '#2a7e85',
      '--pace-cream': '#f4ece1',
      '--pace-ink': '#3b1f1e'
    }
  },
  graphite: {
    label: 'graphite',
    swatch: ['#161b22', '#eef0f2', '#6da9bf'],
    vars: {
      '--bg-top': '#161b22',
      '--bg-bot': '#eef0f2',
      '--on-dark': '#e8ecf0',
      '--on-dark-soft': '#a4adb8',
      '--on-dark-quiet': '#6a7682',
      '--ink': '#0f1620',
      '--ink-soft': '#34404c',
      '--muted': '#5e6b78',
      '--rule': '#d8dde2',
      '--accent': '#9ec4d6',
      '--teal': '#1d6f87',
      '--pace-cream': '#f4ece1',
      '--pace-ink': '#3b1f1e'
    }
  },
  inkteal: {
    label: 'ink teal',
    swatch: ['#0a1f24', '#edf2ef', '#c9b271'],
    vars: {
      '--bg-top': '#0a1f24',
      '--bg-bot': '#edf2ef',
      '--on-dark': '#e6ece8',
      '--on-dark-soft': '#9ab1ad',
      '--on-dark-quiet': '#5f7572',
      '--ink': '#0f2228',
      '--ink-soft': '#2f4548',
      '--muted': '#56696b',
      '--rule': '#d2d8d4',
      '--accent': '#c9b271',
      '--teal': '#247074',
      '--pace-cream': '#f4ece1',
      '--pace-ink': '#3b1f1e'
    }
  }
};

// ---- Pace burndown sparkline ----------------------------------------
function BurndownSpark({ stroke = '#3b1f1e', width = 260, height = 56 }) {
  const points = [
  [0, 8], [28, 12], [56, 14], [86, 22], [116, 24],
  [148, 30], [180, 32], [212, 36], [244, 42], [260, 46]];

  const last = points[points.length - 1];
  // diagonal "pace" guide line from first to bottom-right
  const guide = [[0, 8], [260, 52]];
  const toPath = (pts) =>
  pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x} ${y}`).join(' ');
  return (
    <svg viewBox={`0 0 260 56`} width={width} height={height} style={{ display: 'block', width: '100%', maxWidth: 260 }}>
      <path d={toPath(guide)} stroke={stroke} strokeOpacity="0.22" strokeWidth="1" strokeDasharray="3 4" fill="none" />
      <path d={toPath(points)} stroke={stroke} strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={last[0]} cy={last[1]} r="3" fill={stroke} />
      <circle cx={last[0]} cy={last[1]} r="6" fill={stroke} fillOpacity="0.12" />
    </svg>);

}

// ---- Pace device mocks ----------------------------------------------
// CSS-styled mockups of Pace on desktop (browser window) and mobile (phone),
// using Pace's own palette (chocolate / burnt-orange / cream) so the warmth
// of the product reads against the cool Betterer page.

function PaceDesktopMock() {
  const recent = [
  { who: 'J', name: 'grocery run', amt: '$84.50' },
  { who: 'A', name: 'dinner out', amt: '$62.00' },
  { who: 'J', name: 'gas station', amt: '$48.30' }];

  return (
    <div className="desktop-mock" aria-hidden="true">
      <div className="dm-chrome">
        <div className="dm-dots"><span></span><span></span><span></span></div>
        <div className="dm-url">yourpace.nz · your household budgeting app</div>
      </div>
      <div className="dm-body">
        <div className="dm-head">
          <div className="dm-mark">pace</div>
          <div className="dm-day">october · day 14 of 31</div>
        </div>
        <div className="dm-headline">
          <div className="dm-amount">$842</div>
          <div className="dm-sub">of $2,500 · <b>on pace</b></div>
        </div>
        <div className="dm-track">
          <div className="dm-fill"></div>
          <div className="dm-mark-line"></div>
        </div>
        <div className="dm-rows">
          {recent.map((r, i) =>
          <div key={i} className="dm-row">
              <div>
                <span className="who">{r.who}</span>
                <span className="name">{r.name}</span>
              </div>
              <div className="amt">{r.amt}</div>
            </div>
          )}
        </div>
      </div>
    </div>);

}

function PaceMobileMock() {
  const recent = [
  { who: 'J', name: 'grocery run', amt: '$84.50' },
  { who: 'A', name: 'dinner out', amt: '$62.00' },
  { who: 'J', name: 'gas station', amt: '$48.30' }];

  return (
    <div className="phone-mock" aria-hidden="true">
      <div className="phone-screen">
        <div className="phone-notch"></div>
        <div className="phone-status">9:41</div>
        <div className="phone-hero">
          <div className="phone-hero-top">
            <div className="phone-mark">pace</div>
            <div className="phone-chip">day 14</div>
          </div>
          <div className="phone-amount">$842</div>
          <div className="phone-sub">of $2,500 · on pace</div>
          <div className="phone-bar">
            <div className="phone-bar-fill"></div>
            <div className="phone-bar-mark"></div>
          </div>
        </div>
        <button className="phone-btn">+ add a spend</button>
        <div className="phone-section">recent spends</div>
        <div className="phone-rows">
          {recent.map((r, i) =>
          <div key={i} className="phone-row">
              <div className="pr-left">
                <div className="pr-avi">{r.who}</div>
                <div className="pr-name">{r.name}</div>
              </div>
              <div className="pr-amt">{r.amt}</div>
            </div>
          )}
        </div>
      </div>
    </div>);

}

// ---- Reveal-on-scroll helper ---------------------------------------
// Adds .in to elements in/near viewport, and observes the rest. Robust on
// initial paint: in-viewport elements get .in on the next frame, no waiting
// on the IntersectionObserver's first async callback.
function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal'));
    const vh = window.innerHeight || 800;
    // First pass: anything already in (or close to) the viewport reveals now.
    requestAnimationFrame(() => {
      els.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < vh * 0.95) el.classList.add('in');
      });
    });
    // Observe the rest for scroll reveals.
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    els.forEach((el) => {if (!el.classList.contains('in')) io.observe(el);});
    return () => io.disconnect();
  }, []);
}

// ---- Apply palette + density to document --------------------------
function useApplyTheme(t) {
  useEffect(() => {
    const pal = PALETTES[t.palette] || PALETTES.midnight;
    const root = document.documentElement;
    Object.entries(pal.vars).forEach(([k, v]) => root.style.setProperty(k, v));
  }, [t.palette]);
  useEffect(() => {
    document.body.classList.toggle('dense', !!t.dense);
  }, [t.dense]);
}

// ---- Custom palette swatch picker (3 curated cool palettes) ---------
function PaletteSwatches({ value, onChange }) {
  const keys = ['midnight', 'graphite', 'inkteal'];
  return (
    <div style={{ display: 'flex', gap: 10, padding: '4px 0' }}>
      {keys.map((k) => {
        const p = PALETTES[k];
        const active = value === k;
        return (
          <button
            key={k}
            onClick={() => onChange(k)}
            title={p.label}
            style={{
              flex: 1,
              padding: 0,
              border: 'none',
              cursor: 'pointer',
              background: 'transparent',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'stretch',
              gap: 6
            }}>
            
            <div
              style={{
                height: 44,
                borderRadius: 10,
                background: p.swatch[0],
                position: 'relative',
                overflow: 'hidden',
                boxShadow: active ?
                '0 0 0 2px #fff, 0 0 0 4px #2a7e85' :
                '0 0 0 1px rgba(0,0,0,0.08)',
                transition: 'box-shadow 160ms'
              }}>
              
              <div style={{
                position: 'absolute', right: 6, top: 6, width: 14, height: 14,
                borderRadius: 4, background: p.swatch[1],
                boxShadow: '0 0 0 1px rgba(0,0,0,0.06)'
              }} />
              <div style={{
                position: 'absolute', right: 6, bottom: 6, width: 14, height: 14,
                borderRadius: 4, background: p.swatch[2],
                boxShadow: '0 0 0 1px rgba(0,0,0,0.06)'
              }} />
            </div>
            <div style={{
              fontSize: 10, letterSpacing: '0.08em', textTransform: 'lowercase',
              color: active ? '#2a7e85' : '#5e6f7a',
              fontFamily: 'JetBrains Mono, monospace',
              fontWeight: active ? 600 : 400
            }}>
              {p.label}
            </div>
          </button>);

      })}
    </div>);

}

// =====================================================================
function Site() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  useApplyTheme(t);
  useReveal();

  return (
    <>
      {/* ---------- TOP / HERO ---------- */}
      <div className="top">
        <header className="nav">
          <div className="wordmark reveal">
            better<span className="accent">er</span>
          </div>
          <div className="nav-meta reveal d1">
            <span className="live">est. 2026</span>
          </div>
        </header>

        <section className="hero">
          <h1 className="reveal d2">
            better<span className="accent">er</span><br />
            is the goal.
          </h1>
          <div className="hero-foot">
            <p className="reveal d3">Building apps that help. Then making them better.
Useful apps, built without fuss. The kind you forget are there – until you need them.


            </p>
            <div className="signature reveal d4">- software you want to live with</div>
          </div>
        </section>
      </div>

      {/* ---------- ABOUT ---------- */}
      <section className="about">
        <div className="section-label reveal">a wee manifesto</div>
        <p className="about-body reveal d1">
          Making things that I personally find useful, and giving each one its own vibe. No noise, no growth hacks, no notifications you didn't ask for. Just software that lends a hand.
        </p>

        <div className="about-pillars">
          <div className="pillar reveal d2">
            <div className="pn">01</div>
            <h3>made to be used
</h3>
            <p>Not built to impress, not built to demo. Built because I needed it and figured someone else might too.</p>
          </div>
          <div className="pillar reveal d3">
            <div className="pn">02</div>
            <h3>quiet by default</h3>
            <p>Apps that don't gag for your attention. Engage as much or as little as you choose. A calm little nook on your device. </p>
          </div>
          <div className="pillar reveal d4">
            <div className="pn">03</div>
            <h3>better, then betterer</h3>
            <p>I deliver what I personally use. Maybe not 100% refined but always ready to be made betterer</p>
          </div>
        </div>
      </section>

      {/* ---------- PRODUCTS ---------- */}
      <section className="products">
        <div className="products-head reveal">
          <h2>currently in<br />the workshop</h2>
          <div className="head-meta">01 shipping · 01 in progress</div>
        </div>

        <div className="product-stack">
          <article className="pace-card reveal d1">
            <div className="pace-info">
              <div className="pace-stack">
                <div className="eyebrow">01 · shipping</div>
                <div className="pace-title">Pace</div>
                <div className="pace-tag">household budgeting · ios · android · web</div>
              </div>
              <p className="pace-sub">
                Know your spending pace. A burndown view of the month — no categories,
                no guilt, just an honest sense of where the household stands today.
              </p>
              <div className="pace-foot">
                <a className="pace-link" href="#">visit pace</a>
                <span className="pace-meta">launched 2026</span>
              </div>
            </div>
            <div className="pace-screens">
              <PaceDesktopMock />
              <PaceMobileMock />
            </div>
          </article>

          <article className="next-row reveal d2">
            <div className="num">02 · next</div>
            <div>
              <div className="next-title">something slowly brewing</div>
              <p className="next-sub">in the workshop. more to share when there's something worth showing.</p>
            </div>
            <div className="next-meta">2026 · tba</div>
          </article>
        </div>
      </section>

      {/* ---------- FOOTER ---------- */}
      <div style={{ padding: `0 var(--pad-x)` }}>
        <footer className="foot">
          <div className="foot-mark" style={{ fontSize: "22px" }}>
            better<span className="accent" style={{ fontSize: "22px" }}>er</span>
          </div>
          <div className="foot-links">
            <a href="mailto:hi@betterer.studio">hi@betterer.io</a>
            <a href="#"></a>
          </div>
          <div className="foot-meta">© 2026 · betterer</div>
        </footer>
      </div>

      {/* ---------- TWEAKS ---------- */}
      <TweaksPanel title="Tweaks">
        <TweakSection title="palette">
          <PaletteSwatches value={t.palette} onChange={(v) => setTweak('palette', v)} />
        </TweakSection>
        <TweakSection title="layout">
          <TweakRadio label="density"
          value={t.dense ? 'tight' : 'airy'}
          onChange={(v) => setTweak('dense', v === 'tight')}
          options={['airy', 'tight']} />
        </TweakSection>
      </TweaksPanel>
    </>);

}

Object.assign(window, { Site });