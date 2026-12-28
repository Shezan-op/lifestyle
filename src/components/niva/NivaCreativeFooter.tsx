import React from "react";
import Link from "next/link";
import { nivaMeta, nivaProducts } from "@/data/niva";

export function NivaCreativeFooter() {
  const previewObjects = nivaProducts.slice(0, 3);

  return (
    <footer className="nv-mono-footer">
      <div className="ea-container">
        {/* Top Asymmetrical Editorial Spread */}
        <div className="nv-mono-footer__top">
          <div className="nv-mono-footer__lead">
            <span className="nv-mono-footer__kicker">NIVA OBJECTS · STUDIO COLOPHON</span>
            <p className="nv-mono-footer__statement">
              Spaces that feel collected, never rushed.
            </p>
            <div className="nv-mono-footer__actions">
              <a href="#objects" className="nv-mono-btn">
                Browse Objects
              </a>
              <Link href="/" className="nv-mono-ghost">
                ← The Everyday Atlas
              </Link>
            </div>
          </div>

          <div className="nv-mono-footer__gallery" aria-label="Featured object previews">
            {previewObjects.map((obj) => (
              <a key={obj.id} href="#objects" className="nv-mono-thumb">
                <div className="nv-mono-thumb__frame">
                  <img src={obj.mainImage} alt={obj.imageAlt} />
                </div>
                <span>{obj.name}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Clean 4-Column Hairline Index */}
        <div className="nv-mono-footer__grid">
          <div>
            <p className="nv-mono-col-label">Spaces</p>
            <div className="nv-mono-col-links">
              <a href="#spaces">Living Room</a>
              <a href="#spaces">Dining Table</a>
              <a href="#spaces">Bedroom Corner</a>
              <a href="#spaces">Corners &amp; Details</a>
            </div>
          </div>

          <div>
            <p className="nv-mono-col-label">Objects</p>
            <div className="nv-mono-col-links">
              {nivaProducts.map((p) => (
                <a key={p.id} href="#objects">
                  {p.name}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="nv-mono-col-label">Journal</p>
            <div className="nv-mono-col-links">
              <a href="#philosophy">Our Philosophy</a>
              <a href="#real-spaces">Objects in Real Spaces</a>
              <a href="#social">Instagram · {nivaMeta.instagramHandle}</a>
            </div>
          </div>

          <div>
            <p className="nv-mono-col-label">Portfolio</p>
            <p className="nv-mono-col-note">
              Niva Objects is a fictional contemporary home &amp; living concept created
              for The Everyday Atlas portfolio.
            </p>
            <a href="#main-content" className="nv-mono-top-link">
              ↑ Back to top
            </a>
          </div>
        </div>

        {/* Whisper-Clean Bottom Bar */}
        <div className="nv-mono-footer__bottom">
          <div className="ea-footer-logo-plate" style={{ marginBottom: 0, padding: "8px 14px" }}>
            <img src={nivaMeta.logo} alt={nivaMeta.name} style={{ height: 34 }} />
          </div>
          <span>{nivaMeta.tagline}</span>
        </div>
      </div>
    </footer>
  );
}
