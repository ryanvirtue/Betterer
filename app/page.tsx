"use client";

import { useEffect } from "react";

/* ── Reveal hook ──────────────────────────────────────────────────── */
function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll(".reveal"));
    const vh = window.innerHeight || 800;
    requestAnimationFrame(() => {
      els.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < vh * 0.95) el.classList.add("in");
      });
    });
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
    els.forEach((el) => {
      if (!el.classList.contains("in")) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
}

/* ── Pace Desktop Mock ────────────────────────────────────────────── */
function PaceDesktopMock() {
  const recent = [
    { who: "J", name: "grocery run", amt: "$84.50" },
    { who: "A", name: "dinner out", amt: "$62.00" },
    { who: "J", name: "gas station", amt: "$48.30" },
  ];

  return (
    <div className="desktop-mock" aria-hidden="true">
      <div className="dm-chrome">
        <div className="dm-dots">
          <span></span>
          <span></span>
          <span></span>
        </div>
        <div className="dm-url">yourpace.nz · your household budgeting app</div>
      </div>
      <div className="dm-body">
        <div className="dm-head">
          <div className="dm-mark">pace</div>
          <div className="dm-day">october · day 14 of 31</div>
        </div>
        <div className="dm-headline">
          <div className="dm-amount">$842</div>
          <div className="dm-sub">
            of $2,500 · <b>on pace</b>
          </div>
        </div>
        <div className="dm-track">
          <div className="dm-fill"></div>
          <div className="dm-mark-line"></div>
        </div>
        <div className="dm-rows">
          {recent.map((r, i) => (
            <div key={i} className="dm-row">
              <div>
                <span className="who">{r.who}</span>
                <span className="name">{r.name}</span>
              </div>
              <div className="amt">{r.amt}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Pace Mobile Mock ─────────────────────────────────────────────── */
function PaceMobileMock() {
  const recent = [
    { who: "J", name: "grocery run", amt: "$84.50" },
    { who: "A", name: "dinner out", amt: "$62.00" },
    { who: "J", name: "gas station", amt: "$48.30" },
  ];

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
          {recent.map((r, i) => (
            <div key={i} className="phone-row">
              <div className="pr-left">
                <div className="pr-avi">{r.who}</div>
                <div className="pr-name">{r.name}</div>
              </div>
              <div className="pr-amt">{r.amt}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Page ─────────────────────────────────────────────────────────── */
export default function Home() {
  useReveal();

  return (
    <>
      {/* ── TOP / HERO ─────────────────────────────────────────────── */}
      <div
        className="top"
        style={{
          background: "var(--bg-top)",
          color: "var(--on-dark)",
          padding: "28px var(--pad-x) clamp(80px, 12vw, 150px)",
          borderBottomLeftRadius: "32px",
          borderBottomRightRadius: "32px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Nav */}
        <header
          className="nav"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "relative",
            zIndex: 1,
          }}
        >
          <div
            className="wordmark reveal"
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontSize: "22px",
              letterSpacing: "-0.02em",
              fontWeight: 400,
            }}
          >
            better
            <span
              style={{
                color: "var(--accent)",
                fontStyle: "italic",
                fontFamily: "'Instrument Serif', serif",
              }}
            >
              er
            </span>
          </div>
          <div
            className="nav-meta reveal d1"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "11px",
              letterSpacing: "0.08em",
              color: "var(--on-dark-soft)",
            }}
          >
            <span className="live">est. 2026</span>
          </div>
        </header>

        {/* Hero */}
        <section
          className="hero"
          style={{
            paddingTop: "clamp(80px, 14vw, 160px)",
            maxWidth: "1100px",
            position: "relative",
            zIndex: 1,
          }}
        >
          <h1
            className="reveal d2"
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontWeight: 400,
              fontSize: "clamp(72px, 11.5vw, 156px)",
              lineHeight: 0.92,
              letterSpacing: "-0.035em",
              color: "var(--on-dark)",
              margin: "0 0 36px",
            }}
          >
            better
            <span
              style={{
                fontStyle: "italic",
                color: "var(--accent)",
                display: "inline-block",
                fontFamily: "'Instrument Serif', serif",
              }}
            >
              er
            </span>
            <br />
            is the goal.
          </h1>
          <div
            className="hero-foot"
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "end",
              marginTop: "32px",
              gap: "64px",
              flexWrap: "wrap",
            }}
          >
            <p
              className="reveal d3"
              style={{
                fontSize: "19px",
                lineHeight: 1.5,
                color: "var(--on-dark-soft)",
                maxWidth: "520px",
                margin: 0,
              }}
            >
              Building apps that help. Then making them better. Useful apps,
              built without fuss. The kind you forget are there – until you need
              them.
            </p>
            <div
              className="signature reveal d4"
              style={{
                fontFamily: "'Instrument Serif', serif",
                fontStyle: "italic",
                fontSize: "20px",
                color: "var(--accent)",
              }}
            >
              - software you want to live with
            </div>
          </div>
        </section>
      </div>

      {/* ── ABOUT ──────────────────────────────────────────────────── */}
      <section
        className="about"
        style={{
          padding:
            "clamp(80px, 12vw, 140px) var(--pad-x) clamp(60px, 8vw, 96px)",
          maxWidth: "1200px",
        }}
      >
        <div
          className="section-label reveal"
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "11px",
            letterSpacing: "0.14em",
            color: "var(--teal)",
            textTransform: "lowercase",
            display: "inline-flex",
            alignItems: "center",
            gap: "10px",
            marginBottom: "28px",
          }}
        >
          a wee manifesto
        </div>
        <p
          className="about-body reveal d1"
          style={{
            fontFamily: "'Instrument Serif', serif",
            fontWeight: 400,
            fontSize: "clamp(28px, 4vw, 48px)",
            lineHeight: 1.22,
            letterSpacing: "-0.015em",
            color: "var(--ink)",
            maxWidth: "980px",
            margin: 0,
          }}
        >
          Making things that I personally find useful, and giving each one its
          own vibe. No noise, no growth hacks, no notifications you didn&apos;t ask
          for. Just software that lends a hand.
        </p>

        <div
          className="about-pillars"
          style={{
            marginTop: "clamp(48px, 6vw, 80px)",
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            gap: "clamp(24px, 3vw, 48px)",
          }}
        >
          {/* Pillar 01 */}
          <div className="pillar reveal d2">
            <div
              className="pn"
              style={{
                fontFamily: "'Instrument Serif', serif",
                fontStyle: "italic",
                fontSize: "28px",
                color: "var(--accent)",
                letterSpacing: "-0.02em",
                marginBottom: "12px",
                filter: "saturate(0.9)",
              }}
            >
              01
            </div>
            <h3
              style={{
                fontFamily: "'Instrument Serif', serif",
                fontWeight: 400,
                fontSize: "24px",
                letterSpacing: "-0.01em",
                margin: "0 0 8px",
                color: "var(--ink)",
              }}
            >
              made to be used
            </h3>
            <p
              style={{
                fontSize: "14.5px",
                color: "var(--ink-soft)",
                lineHeight: 1.6,
                margin: 0,
                maxWidth: "30ch",
              }}
            >
              Not built to impress, not built to demo. Built because I needed it
              and figured someone else might too.
            </p>
          </div>

          {/* Pillar 02 */}
          <div className="pillar reveal d3">
            <div
              className="pn"
              style={{
                fontFamily: "'Instrument Serif', serif",
                fontStyle: "italic",
                fontSize: "28px",
                color: "var(--accent)",
                letterSpacing: "-0.02em",
                marginBottom: "12px",
                filter: "saturate(0.9)",
              }}
            >
              02
            </div>
            <h3
              style={{
                fontFamily: "'Instrument Serif', serif",
                fontWeight: 400,
                fontSize: "24px",
                letterSpacing: "-0.01em",
                margin: "0 0 8px",
                color: "var(--ink)",
              }}
            >
              quiet by default
            </h3>
            <p
              style={{
                fontSize: "14.5px",
                color: "var(--ink-soft)",
                lineHeight: 1.6,
                margin: 0,
                maxWidth: "30ch",
              }}
            >
              Apps that don&apos;t gag for your attention. Engage as much or as
              little as you choose. A calm little nook on your device.
            </p>
          </div>

          {/* Pillar 03 */}
          <div className="pillar reveal d4">
            <div
              className="pn"
              style={{
                fontFamily: "'Instrument Serif', serif",
                fontStyle: "italic",
                fontSize: "28px",
                color: "var(--accent)",
                letterSpacing: "-0.02em",
                marginBottom: "12px",
                filter: "saturate(0.9)",
              }}
            >
              03
            </div>
            <h3
              style={{
                fontFamily: "'Instrument Serif', serif",
                fontWeight: 400,
                fontSize: "24px",
                letterSpacing: "-0.01em",
                margin: "0 0 8px",
                color: "var(--ink)",
              }}
            >
              better, then betterer
            </h3>
            <p
              style={{
                fontSize: "14.5px",
                color: "var(--ink-soft)",
                lineHeight: 1.6,
                margin: 0,
                maxWidth: "30ch",
              }}
            >
              I deliver what I personally use. Maybe not 100% refined but always
              ready to be made betterer
            </p>
          </div>
        </div>
      </section>

      {/* ── PRODUCTS ───────────────────────────────────────────────── */}
      <section
        className="products"
        style={{
          padding:
            "clamp(40px, 5vw, 80px) var(--pad-x) clamp(80px, 10vw, 140px)",
        }}
      >
        <div
          className="products-head reveal"
          style={{
            display: "flex",
            alignItems: "end",
            justifyContent: "space-between",
            marginBottom: "40px",
            gap: "32px",
          }}
        >
          <h2
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontWeight: 400,
              fontSize: "clamp(40px, 5.5vw, 64px)",
              letterSpacing: "-0.02em",
              lineHeight: 1,
              margin: 0,
              flex: "0 0 auto",
            }}
          >
            currently in
            <br />
            the workshop
          </h2>
          <div
            className="head-meta"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "11px",
              letterSpacing: "0.12em",
              color: "var(--muted)",
              textTransform: "lowercase",
              paddingBottom: "8px",
            }}
          >
            01 shipping · 01 in progress
          </div>
        </div>

        <div
          className="product-stack"
          style={{ display: "flex", flexDirection: "column", gap: "16px" }}
        >
          {/* Pace card */}
          <article
            className="pace-card reveal d1"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1.1fr",
              gap: "clamp(32px, 4vw, 64px)",
              alignItems: "stretch",
              background: "#ffffff",
              borderRadius: "24px",
              padding: "clamp(32px, 3.5vw, 52px)",
              transition:
                "transform 220ms cubic-bezier(.2,.7,.2,1), box-shadow 220ms",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.transform =
                "translateY(-2px)";
              (e.currentTarget as HTMLElement).style.boxShadow =
                "0 14px 40px rgba(14,24,34,0.07)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.transform = "";
              (e.currentTarget as HTMLElement).style.boxShadow = "";
            }}
          >
            {/* Info */}
            <div
              className="pace-info"
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "14px",
                minWidth: 0,
              }}
            >
              <div
                className="pace-stack"
                style={{ display: "flex", flexDirection: "column", gap: "14px" }}
              >
                <div
                  className="eyebrow"
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "11px",
                    letterSpacing: "0.14em",
                    color: "var(--muted)",
                    textTransform: "lowercase",
                  }}
                >
                  01 · shipping
                </div>
                <div
                  className="pace-title"
                  style={{
                    fontFamily: "'Newsreader', serif",
                    fontStyle: "italic",
                    fontWeight: 500,
                    fontSize: "clamp(44px, 4.2vw, 56px)",
                    letterSpacing: "-0.02em",
                    lineHeight: 1,
                    color: "var(--pace-ink)",
                  }}
                >
                  Pace
                </div>
                <div
                  className="pace-tag"
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "10px",
                    letterSpacing: "0.14em",
                    color: "var(--pace-ink)",
                    opacity: 0.6,
                    textTransform: "lowercase",
                    marginTop: "4px",
                  }}
                >
                  household budgeting · ios · android · web
                </div>
              </div>
              <p
                className="pace-sub"
                style={{
                  fontSize: "15.5px",
                  color: "var(--ink-soft)",
                  margin: 0,
                  maxWidth: "440px",
                  lineHeight: 1.55,
                }}
              >
                Know your spending pace. A burndown view of the month — no
                categories, no guilt, just an honest sense of where the
                household stands today.
              </p>
              <div
                className="pace-foot"
                style={{
                  marginTop: "auto",
                  display: "flex",
                  gap: "24px",
                  alignItems: "center",
                  paddingTop: "16px",
                  flexWrap: "wrap",
                }}
              >
                <a
                  className="pace-link"
                  href="http://yourpace.nz"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "14px",
                    color: "var(--teal)",
                    textDecoration: "none",
                    fontWeight: 500,
                    transition: "gap 180ms ease",
                  }}
                >
                  visit pace
                </a>
                <span
                  className="pace-meta"
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "10px",
                    letterSpacing: "0.14em",
                    color: "var(--muted)",
                    textTransform: "lowercase",
                  }}
                >
                  launched 2026
                </span>
              </div>
            </div>

            {/* Device mockups */}
            <div
              className="pace-screens"
              style={{ position: "relative", minHeight: "360px" }}
            >
              <PaceDesktopMock />
              <PaceMobileMock />
            </div>
          </article>

          {/* Next row */}
          <article
            className="next-row reveal d2"
            style={{
              display: "grid",
              gridTemplateColumns: "200px 1fr 320px",
              gap: "40px",
              alignItems: "center",
              padding: "36px 44px",
              borderRadius: "24px",
              background: "transparent",
              border: "1px dashed var(--rule)",
            }}
          >
            <div
              className="num"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "11px",
                letterSpacing: "0.14em",
                color: "var(--muted)",
              }}
            >
              02 · next
            </div>
            <div>
              <div
                className="next-title"
                style={{
                  fontFamily: "'Instrument Serif', serif",
                  fontStyle: "italic",
                  fontSize: "28px",
                  color: "var(--ink-soft)",
                  letterSpacing: "-0.02em",
                  marginBottom: "4px",
                }}
              >
                something slowly brewing
              </div>
              <p
                className="next-sub"
                style={{
                  fontSize: "14px",
                  color: "var(--muted)",
                  margin: 0,
                }}
              >
                in the workshop. more to share when there&apos;s something worth
                showing.
              </p>
            </div>
            <div
              className="next-meta"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "10px",
                letterSpacing: "0.14em",
                color: "var(--muted)",
                textAlign: "right",
                textTransform: "lowercase",
              }}
            >
              2026 · tba
            </div>
          </article>
        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────────────────────────── */}
      <div style={{ padding: "0 var(--pad-x)" }}>
        <footer
          className="foot"
          style={{
            padding: "48px 0 56px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "24px",
            flexWrap: "wrap",
            borderTop: "1px solid var(--rule)",
          }}
        >
          <div
            className="foot-mark"
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontSize: "22px",
              letterSpacing: "-0.02em",
            }}
          >
            better
            <span
              style={{
                color: "var(--teal)",
                fontStyle: "italic",
                fontFamily: "'Instrument Serif', serif",
              }}
            >
              er
            </span>
          </div>
          <div
            className="foot-links"
            style={{
              display: "flex",
              gap: "24px",
              fontFamily: "'Manrope', sans-serif",
              fontSize: "14px",
            }}
          >
            <a
              href="mailto:hi@betterer.studio"
              style={{
                color: "var(--ink)",
                textDecoration: "none",
                borderBottom: "1px solid var(--rule)",
                paddingBottom: "2px",
                transition: "border-color 180ms",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderBottomColor =
                  "var(--teal)";
                (e.currentTarget as HTMLElement).style.color = "var(--teal)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderBottomColor =
                  "var(--rule)";
                (e.currentTarget as HTMLElement).style.color = "var(--ink)";
              }}
            >
              hi@betterer.io
            </a>
          </div>
          <div
            className="foot-meta"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "11px",
              letterSpacing: "0.06em",
              color: "var(--muted)",
            }}
          >
            © 2026 · betterer
          </div>
        </footer>
      </div>
    </>
  );
}
