import React from "react";
import Link from "next/link";
import { taarikaMeta, taarikaProducts } from "@/data/taarika";

export function TaarikaCreativeFooter() {
  return (
    <footer className="tl-creative-footer">
      {/* Antique gold ornamental arch & floral line crest */}
      <svg
        className="tl-footer-crest"
        viewBox="0 0 360 360"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M50 340 V170 C50 92, 108 32, 180 32 C252 32, 310 92, 310 170 V340"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeDasharray="6 6"
        />
        <path
          d="M84 340 V176 C84 114, 127 66, 180 66 C233 66, 276 114, 276 176 V340"
          stroke="currentColor"
          strokeWidth="0.9"
          opacity="0.7"
        />
        <circle cx="180" cy="148" r="34" stroke="currentColor" strokeWidth="0.9" opacity="0.55" />
        <path
          d="M180 96 L190 132 L226 148 L190 164 L180 200 L170 164 L134 148 L170 132 Z"
          stroke="currentColor"
          strokeWidth="0.9"
          opacity="0.6"
        />
      </svg>

      <div className="ea-container tl-creative-footer__inner">
        <div className="tl-creative-footer__top">
          <div className="ea-footer-logo-plate">
            <img src={taarikaMeta.logo} alt={taarikaMeta.name} style={{ height: 42 }} />
          </div>
          <p className="tl-creative-footer__closing">
            Every thread holds a story worth wearing.
          </p>
        </div>

        <div className="tl-creative-footer__cols">
          <div>
            <p className="tl-footer-col-label">Collections</p>
            <div className="tl-footer-col-links">
              <a href="#collections">Curated Edits</a>
              <a href="#signature">Signature Silhouettes</a>
              <a href="#story">Our Story</a>
              <a href="#craft">Textile & Craft</a>
            </div>
          </div>

          <div>
            <p className="tl-footer-col-label">Women & Men</p>
            <div className="tl-footer-col-links">
              {taarikaProducts.map((p) => (
                <a key={p.id} href="#signature">
                  {p.name}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="tl-footer-col-label">House of Taarika</p>
            <div className="tl-footer-col-links">
              <a href="#social">Instagram · {taarikaMeta.instagramHandle}</a>
              <a href="#main-content">Back to Carousel</a>
              <Link href="/">← Back to The Everyday Atlas</Link>
            </div>
          </div>
        </div>

        <p className="tl-oversized-wordmark" aria-hidden="true">
          TAARIKA LOOM
        </p>

        <div className="tl-creative-footer__bottom">
          <span>{taarikaMeta.tagline}</span>
          <span>
            Taarika Loom is a fictional fashion brand concept created for The Everyday Atlas portfolio.
          </span>
        </div>
      </div>
    </footer>
  );
}
