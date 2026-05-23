/* global React */
// Betterer — three site variations rendered inside DesignCanvas artboards.

const { useState } = React;

// ---------- Tiny shared bits ----------

// A miniature "burndown" line to nod to Pace's vibe in the product cards.
function BurndownSpark({ stroke = '#3b1f1e', width = 200, height = 64 }) {
  // pseudo-data: a wandering descent
  const points = [
    [0, 8], [22, 14], [40, 12], [62, 22], [82, 28],
    [104, 24], [126, 36], [148, 42], [170, 38], [192, 52],
  ];
  const guide = points.map(([x]) => [x, 8 + (52 - 8) * (x / 192)]); // straight pace line
  const toPath = (pts) =>
    pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x} ${y}`).join(' ');
  return (
    <svg
      viewBox={`0 0 200 64`}
      width={width}
      height={height}
      style={{ display: 'block' }}
    >
      <path
        d={toPath(guide)}
        stroke={stroke}
        strokeOpacity="0.25"
        strokeWidth="1"
        strokeDasharray="3 3"
        fill="none"
      />
      <path
        d={toPath(points)}
        stroke={stroke}
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {points.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i === points.length - 1 ? 2.5 : 1.2} fill={stroke} />
      ))}
    </svg>
  );
}

// =====================================================================
// VARIATION 1 — "Quiet Editorial"
//   ice + slate. centered serif voice. very airy. minimal nav.
// =====================================================================
function VariantQuiet() {
  return (
    <div className="v1" style={{ minHeight: '100%' }}>
      <header className="nav">
        <div className="wordmark">betterer<span className="dot">.</span></div>
        <div className="nav-meta">est. 2026 · a one-person studio</div>
      </header>

      <section className="hero">
        <div className="eyebrow">a small product studio</div>
        <h1>
          small tools,<br />
          made <em>a little</em> betterer.
        </h1>
        <p className="lede">
          Betterer is the umbrella for digital products built carefully — one at a time,
          by one person, with the patience that quiet software deserves.
        </p>
      </section>

      <section className="about">
        <div className="about-grid">
          <div className="section-label">about</div>
          <div className="about-body">
            <p>
              The name is on purpose. <span>"Betterer" isn't proper English</span> — it's the word
              you use when you're more interested in the next version than the current one.
            </p>
            <p>
              Each product is its own thing, with its own voice. The studio is just
              a steady place for them to live, grow up, and be looked after.
            </p>
          </div>
        </div>
      </section>

      <section className="products">
        <div className="products-head">
          <div className="section-label">products</div>
          <h2>currently shipping<br />one quiet thing.</h2>
        </div>

        <div className="product-row">
          <div className="section-label">01</div>
          <div>
            <div className="product-card">
              <div>
                <div className="pace-mark">Pace</div>
                <div className="pace-tag">household budgeting · ios</div>
                <p className="pace-desc">
                  A burndown view of the month's spend. No categories, no guilt —
                  just an honest sense of where the household is right now.
                </p>
                <a className="pace-link" href="#">visit pace</a>
              </div>
              <div className="pace-preview">
                <div className="pace-preview-head">
                  <div>
                    <div className="num">$842</div>
                    <div className="lbl" style={{ marginTop: 4 }}>spent · day 14</div>
                  </div>
                  <div className="lbl">on pace</div>
                </div>
                <BurndownSpark stroke="#3b1f1e" width={220} height={64} />
              </div>
            </div>
            <div className="more-soon">
              <span className="label-mono">02 · next</span>
              <span>another tool is in the workshop — quietly.</span>
            </div>
          </div>
        </div>
      </section>

      <footer>
        <div className="section-label">contact</div>
        <div className="foot-mark">betterer<span style={{ color: '#2f6b73' }}>.</span></div>
        <div className="foot-links">
          <a href="mailto:hi@betterer.studio">hi@betterer.studio</a>
          <span className="foot-meta">© 2026</span>
        </div>
      </footer>
    </div>
  );
}

// =====================================================================
// VARIATION 2 — "Atelier"
//   confident studio. asymmetric grid. teal accent. pace card goes
//   chocolate to let Pace keep its own warmth as a feature surface.
// =====================================================================
function VariantAtelier() {
  return (
    <div className="v2" style={{ minHeight: '100%' }}>
      <header className="nav">
        <div className="nav-left">
          <span className="mark-dot"></span>
          <span className="wordmark">betterer</span>
        </div>
        <nav className="nav-right">
          <a href="#about">about</a>
          <a href="#products">products</a>
          <a href="#contact">contact</a>
        </nav>
      </header>

      <section className="hero">
        <h1>
          a studio for<br />
          software that tries<br />
          a little <span className="alt">harder.</span>
        </h1>
        <div className="hero-right">
          <p className="lede">
            Betterer is a one-person product label. We make a small number of careful
            things and look after them properly — no roadmap theatre, no growth hacks.
          </p>
          <div className="hero-meta">
            <div>
              <span className="label">based</span>
              <span className="val">solo · remote</span>
            </div>
            <div>
              <span className="label">shipping</span>
              <span className="val">1 product · more soon</span>
            </div>
          </div>
        </div>
      </section>

      <section className="about" id="about">
        <div className="item">
          <div className="num">01</div>
          <h3>made by one person</h3>
          <p>
            Every product is designed, built, and supported by the same pair of hands.
            That's the constraint — and it's why the work stays small enough to be good.
          </p>
        </div>
        <div className="item">
          <div className="num">02</div>
          <h3>quiet by default</h3>
          <p>
            No notifications you didn't ask for. No streaks, no nudges. Software should
            sit in the corner of your life and do its job when you come to it.
          </p>
        </div>
        <div className="item">
          <div className="num">03</div>
          <h3>better, then betterer</h3>
          <p>
            Things ship when they're useful, not when they're done. The name is the
            promise: we keep going after the launch.
          </p>
        </div>
      </section>

      <section className="products" id="products">
        <div className="products-head">
          <h2>the workshop</h2>
          <div className="meta">01 shipping · 01 in progress</div>
        </div>

        <div className="product-grid">
          <article className="pace-card">
            <div className="pace-top">
              <div>
                <div className="pace-name">Pace</div>
                <div style={{ opacity: 0.6, fontFamily: 'JetBrains Mono, monospace', fontSize: 10, letterSpacing: '0.14em', marginTop: 8 }}>
                  household budgeting · ios
                </div>
              </div>
              <div className="pace-chip">shipping</div>
            </div>
            <div>
              <p className="pace-desc">
                Know your spending pace. A burndown view of the month — no categories,
                no guilt, just an honest sense of where the household stands today.
              </p>
            </div>
            <div className="pace-bottom">
              <div style={{ background: '#f4ece1', borderRadius: 16, padding: '14px 18px', flex: '0 0 auto' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10, gap: 24 }}>
                  <div style={{ fontFamily: 'Newsreader, serif', fontSize: 28, fontWeight: 500, color: '#3b1f1e', letterSpacing: '-0.02em' }}>$842</div>
                  <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9, letterSpacing: '0.14em', color: '#3b1f1e', opacity: 0.6 }}>day 14 · on pace</div>
                </div>
                <BurndownSpark stroke="#3b1f1e" width={220} height={56} />
              </div>
              <a className="pace-link" href="#">visit pace</a>
            </div>
          </article>

          <article className="more-card">
            <div className="more-eye">02 · in the workshop</div>
            <div>
              <h3>something for<br />reading, slowly.</h3>
              <p>A tool for the part of the internet that's worth saving.</p>
            </div>
            <div className="more-eye">2026 · tba</div>
          </article>
        </div>
      </section>

      <footer id="contact">
        <div className="foot-mark">betterer</div>
        <div style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
          <a href="mailto:hi@betterer.studio" style={{ color: '#0e2730', textDecoration: 'none', fontSize: 14, borderBottom: '1px solid #d4dcdb', paddingBottom: 2 }}>hi@betterer.studio</a>
          <div className="foot-meta">© 2026 · made carefully</div>
        </div>
      </footer>
    </div>
  );
}

// =====================================================================
// VARIATION 3 — "Midnight Indie"
//   split mood — midnight hero, warm paper below. the "betterer" wordplay
//   is the visible hero motif (a struck-through "better" becoming
//   "betterer"). most personal of the three.
// =====================================================================
function VariantMidnight() {
  return (
    <div className="v3" style={{ minHeight: '100%' }}>
      <div className="top">
        <header className="nav">
          <div className="wordmark">
            bett<span className="accent">er</span>er
          </div>
          <div className="nav-meta"><span className="live">indie product studio · 2026</span></div>
        </header>

        <section className="hero">
          <h1>
            <span className="stk">better</span><span className="accent">er</span><br />
            is the goal.
          </h1>
          <div className="hero-foot">
            <p>
              Betterer is an independent studio for small, considered digital tools.
              The name is a tell: we'd rather keep improving the thing than declare it done.
            </p>
            <div className="signature">— one person, working in the open.</div>
          </div>
        </section>
      </div>

      <section className="about">
        <div className="section-label">a quiet manifesto</div>
        <p className="about-body">
          We make <em>a small number of things</em>, look after them properly,
          and let each one have its own voice. <span className="quiet">No roadmap theatre, no growth hacks, no notifications you didn't ask for.</span> Just steady, friendly software.
        </p>
      </section>

      <section className="products">
        <h2>currently in the workshop</h2>
        <div className="product-stack">
          <div className="pace-row">
            <div className="num">01 · shipping</div>
            <div>
              <div className="pace-title">Pace</div>
              <p className="pace-sub">
                Household budgeting as a burndown — no categories, no guilt, just an
                honest sense of the month so far.
              </p>
            </div>
            <div className="pace-preview">
              <div className="pp-top">
                <div className="pp-num">$842</div>
                <div className="pp-lbl">day 14</div>
              </div>
              <BurndownSpark stroke="#3b1f1e" width={208} height={48} />
            </div>
          </div>

          <div className="next-row">
            <div className="num">02 · next</div>
            <div>
              <div className="next-title">something for reading, slowly</div>
              <p className="next-sub">in the workshop. tba.</p>
            </div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, letterSpacing: '0.14em', color: '#5e6f7a', textAlign: 'right' }}>
              2026 · tba
            </div>
          </div>
        </div>
      </section>

      <footer>
        <div className="foot-mark">bett<span style={{ color: '#2a7e85', fontStyle: 'italic' }}>er</span>er</div>
        <div className="foot-links">
          <a href="mailto:hi@betterer.studio">hi@betterer.studio</a>
        </div>
        <div className="foot-meta">© 2026 · made one at a time</div>
      </footer>
    </div>
  );
}

Object.assign(window, { VariantQuiet, VariantAtelier, VariantMidnight });
