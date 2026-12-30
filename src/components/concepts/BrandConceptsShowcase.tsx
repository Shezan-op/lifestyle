"use client";

import React, { useEffect, useState } from "react";
import { BrandConceptConfig } from "@/data/concepts";

interface BrandConceptsShowcaseProps {
  config: BrandConceptConfig;
}

const JOURNEY_STEPS = [
  { num: "I", title: "Discovery", tag: "Audit & Research", desc: "We study your audience, craft, voice and existing touchpoints — giving you total clarity on where true distinction lies." },
  { num: "II", title: "Direction", tag: "Brand Blueprint", desc: "Visual mood, typography, palette, social cadence and search architecture align into a single coherent creative blueprint." },
  { num: "III", title: "Creation", tag: "Design & Build", desc: "Identity systems, flagship web experiences, curated shoots and gentle enquiry automation are crafted side by side." },
  { num: "IV", title: "Growth", tag: "Scale & Visibility", desc: "Consistent publishing, seasonal storytelling and ongoing local-search care keep your brand timeless and sought after." },
];

export function BrandConceptsShowcase({ config }: BrandConceptsShowcaseProps) {
  const [waStep, setWaStep] = useState(config.waMessages.length);

  // Subtle step-by-step replay for the WhatsApp concept thread
  const replayThread = () => {
    setWaStep(0);
    config.waMessages.forEach((_, i) => {
      setTimeout(() => setWaStep(i + 1), 450 * (i + 1));
    });
  };

  useEffect(() => {
    setWaStep(config.waMessages.length);
  }, [config.id, config.waMessages.length]);

  return (
    <div className="bc-wrap" aria-label={`${config.brandName} brand growth concepts`}>
      {/* CH 01: WEBSITE & SEO CONCEPT */}
      <section className="bc-band bc-band--surface">
        <div className="ea-container">
          <div className="bc-head">
            <h2 className="bc-title">Website &amp; SEO</h2>
            <p className="bc-benefit">
              A calm, fast-loading storefront structured for search so discerning shoppers discover {config.brandName} first on every screen.
            </p>
          </div>

          <div className="bc-seo-grid">
            <div className="bc-laptop">
              <div className="bc-laptop-bar" aria-hidden="true">
                <span className="bc-dot" />
                <span className="bc-dot" />
                <span className="bc-dot" />
                <span className="bc-laptop-url">{config.domainUrl} — Flagship Concept</span>
              </div>
              <div className="bc-laptop-screen">
                <img src={config.previewImage} alt={config.previewAlt} />
              </div>
            </div>

            <div className="bc-seo-card" aria-label="Sample Google search result concept">
              <div className="bc-seo-bar">
                <span className="bc-seo-g">G</span>
                <span>{config.seoQuery}</span>
              </div>
              <div className="bc-seo-site">{config.domainUrl}</div>
              <div className="bc-seo-title">{config.seoTitle}</div>
              <p className="bc-seo-desc">{config.seoDesc}</p>
              <div className="bc-seo-links">
                {config.seoLinks.map((lnk) => (
                  <span key={lnk}>{lnk}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CH 02: SOCIAL CONTENT CALENDAR */}
      <section className="bc-band">
        <div className="ea-container">
          <div className="bc-head">
            <h2 className="bc-title">Weekly Publishing Cadence</h2>
            <p className="bc-benefit">
              A disciplined weekly rhythm keeping {config.brandName} cohesive, recognizable, and worth following across Instagram.
            </p>
          </div>

          <div className="bc-calendar">
            {config.calendar.map((c) => (
              <article key={c.day} className="bc-cal-card">
                <img src={c.image} alt={`${c.day} — ${c.format}`} className="bc-cal-img" />
                <div className="bc-cal-scrim" aria-hidden="true" />
                <span className="bc-cal-day-badge">{c.day}</span>
                <div className="bc-cal-content">
                  <strong className="bc-cal-format">{c.format}</strong>
                  <span className="bc-cal-topic">{c.topic}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CH 03: BRAND IDENTITY SYSTEM — ELEVATED DESIGNER BRAND BOOK */}
      <section className="bc-band bc-band--primary">
        <div className="ea-container">
          <div className="bc-head">
            <h2 className="bc-title">Branding Direction</h2>
            <p className="bc-benefit">
              Logo-matched colour palettes and expressive typography ensure {config.brandName} feels unmistakable across packaging and screens.
            </p>
          </div>

          <div className="bc-brandbook">
            <div className="bc-palette-strip">
              {config.swatches.map((s, idx) => (
                <div key={s.hex} className="bc-palette-card">
                  <div className="bc-palette-fill" style={{ background: s.hex }} />
                  <div className="bc-palette-meta">
                    <span className="bc-palette-role">
                      {idx === 0 ? "Primary" : idx === 1 ? "Deep" : idx === 2 ? "Accent" : "Canvas"}
                    </span>
                    <strong className="bc-swatch-name">{s.name}</strong>
                    <span className="bc-swatch-hex">{s.hex}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="bc-specimen">
              <div className="bc-specimen__top">
                <span className="bc-specimen__aa">Aa</span>
                <div className="bc-specimen__img">
                  <img src={config.previewImage} alt={config.previewAlt} />
                </div>
              </div>
              <div className="bc-specimen__bottom">
                <p className="bc-specimen__family">{config.fontLabel}</p>
                <p className="bc-specimen__note">{config.fontNote}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CH 04: WHATSAPP QUIET ASSISTANT AUTOMATION */}
      <section className="bc-band bc-band--surface">
        <div className="ea-container">
          <div className="bc-wa-grid">
            <div>
              <h2 className="bc-title" style={{ marginBottom: 14 }}>Enquiry Automation</h2>
              <p className="bc-benefit" style={{ justifySelf: "start" }}>
                Warm, on-brand replies keep every late-night customer message personal even when the studio is closed.
              </p>
              <div className="bc-wa-points">
                <div className="bc-wa-point">
                  <strong>Instant Reception</strong>
                  <span>Enquiry</span>
                </div>
                <div className="bc-wa-point">
                  <strong>On-Brand Tone</strong>
                  <span>Guided Reply</span>
                </div>
                <div className="bc-wa-point">
                  <strong>Gentle Check-In</strong>
                  <span>Follow-Up</span>
                </div>
              </div>
            </div>

            <div className="bc-wa-card" aria-label="Animated WhatsApp conversation concept">
              <div className="bc-wa-head">
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span className="bc-wa-avatar" aria-hidden="true">
                    {config.brandName.charAt(0)}
                  </span>
                  <div>
                    <strong style={{ display: "block", fontSize: "0.9rem" }}>
                      {config.brandName} Concierge
                    </strong>
                    <small style={{ fontSize: "0.64rem", letterSpacing: "0.12em", textTransform: "uppercase", opacity: 0.8 }}>
                      WhatsApp Concept
                    </small>
                  </div>
                </div>
                <button type="button" className="bc-wa-replay" onClick={replayThread}>
                  Replay
                </button>
              </div>
              <div className="bc-wa-body">
                {config.waMessages.map((m, idx) => (
                  <div
                    key={`${m.time}-${idx}`}
                    className={`bc-wa-msg bc-wa-msg--${m.from} ${idx >= waStep ? "is-hidden" : ""}`}
                  >
                    {m.text}
                    <span className="bc-wa-time">{m.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CH 05: GOOGLE BUSINESS PROFILE BEFORE / AFTER */}
      <section className="bc-band">
        <div className="ea-container">
          <div className="bc-head">
            <h2 className="bc-title">Local Search Presence</h2>
            <p className="bc-benefit">
              Compare an overlooked unclaimed listing with a curated {config.brandName} Google Business Profile.
            </p>
          </div>

          <div className="bc-gbp-compare">
            {/* BEFORE — Unclaimed Generic Listing */}
            <article className="bc-gbp-card bc-gbp-card--before">
              <div className="bc-gbp-card__head">
                <span className="bc-gbp-pill bc-gbp-pill--muted">Before — Unclaimed</span>
                <span className="bc-gbp-status">Not verified</span>
              </div>
              <div className="bc-gbp-no-photo">
                <span>No cover photo</span>
              </div>
              <div className="bc-gbp-body">
                <h4 className="bc-gbp-name">{config.gbpBeforeTitle}</h4>
                <p className="bc-gbp-sub">Unclaimed listing · Hours not confirmed</p>
                <ul className="bc-gbp-checks bc-gbp-checks--bad">
                  <li>No editorial photography</li>
                  <li>Missing service categories</li>
                  <li>No website or WhatsApp link</li>
                </ul>
              </div>
            </article>

            {/* AFTER — Curated Optimised Listing */}
            <article className="bc-gbp-card bc-gbp-card--after">
              <div className="bc-gbp-card__head">
                <span className="bc-gbp-pill bc-gbp-pill--good">After — Optimised</span>
                <span className="bc-gbp-status">✓ Verified Concept</span>
              </div>
              <div className="bc-gbp-cover">
                <img src={config.previewImage} alt={config.previewAlt} />
                <div className="bc-gbp-cover__scrim" aria-hidden="true" />
                <div className="bc-gbp-cover__meta">
                  <strong>{config.gbpAfterTitle}</strong>
                  <small>★★★★★ 4.9 · Open Today</small>
                </div>
              </div>
              <div className="bc-gbp-body">
                <p className="bc-gbp-sub">{config.gbpAfterSub}</p>
                <div className="bc-gbp-actions" aria-hidden="true">
                  <span>Directions</span>
                  <span>Call</span>
                  <span>WhatsApp</span>
                  <span>Website</span>
                </div>
                <ul className="bc-gbp-checks bc-gbp-checks--good">
                  <li>Art-directed cover &amp; product gallery</li>
                  <li>Refined categories &amp; local search copy</li>
                  <li>Direct booking &amp; WhatsApp enquiry prompt</li>
                </ul>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* CH 06: 4-STAGE GROWTH JOURNEY */}
      <section className="bc-band bc-band--primary">
        <div className="ea-container">
          <div className="bc-head">
            <h2 className="bc-title">Your Growth Journey</h2>
            <p className="bc-benefit">
              Four calm, deliberate stages that move {config.brandName} from scattered presence to unmistakable authority.
            </p>
          </div>

          <div className="bc-journey-timeline">
            <div className="bc-journey-rail" aria-hidden="true" />
            <div className="bc-journey">
              {JOURNEY_STEPS.map((s) => (
                <article key={s.num} className="bc-journey-card">
                  <span className="bc-journey-dot" aria-hidden="true" />
                  <span className="bc-journey-watermark" aria-hidden="true">
                    {s.num}
                  </span>
                  <span className="bc-journey-num">Stage {s.num}</span>
                  <h3 className="bc-journey-title">{s.title}</h3>
                  <p className="bc-journey-desc">{s.desc}</p>
                  <span className="bc-journey-tag">{s.tag}</span>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
