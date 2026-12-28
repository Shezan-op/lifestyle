import React from "react";
import Link from "next/link";
import { roveoMeta, roveoProducts } from "@/data/roveo";
import { ArrowRightIcon } from "@/components/brand/BrandMotifs";

export function RoveoCreativeFooter() {
  const tickerText = "DROP 04  /  PACE WHITE  /  STEALTH BLACK  /  DRIFT GREEN  /  TEMPO CHUNKY  /  STRIDE RETRO  /  ";

  return (
    <footer className="rv-creative-footer">
      {/* Electric lime angled speed stripe */}
      <div className="rv-footer-speedbar" aria-hidden="true" />

      {/* Track lap graphic */}
      <svg
        className="rv-footer-track"
        viewBox="0 0 480 260"
        fill="none"
        aria-hidden="true"
      >
        <rect x="20" y="20" width="440" height="220" rx="110" stroke="currentColor" strokeWidth="1.5" />
        <rect x="52" y="52" width="376" height="156" rx="78" stroke="currentColor" strokeWidth="1" opacity="0.6" />
        <line x1="240" y1="0" x2="240" y2="260" stroke="currentColor" strokeWidth="1" strokeDasharray="8 8" opacity="0.4" />
      </svg>

      {/* Bold Lime Ticker Strip */}
      <div className="rv-footer-ticker" aria-hidden="true">
        <div className="rv-footer-ticker__track">
          <span>{tickerText.repeat(4)}</span>
        </div>
      </div>

      <div className="ea-container rv-creative-footer__inner">
        <div className="rv-creative-footer__hero-row">
          <div>
            <span className="rv-footer-kicker">READY FOR THE NEXT MOVE</span>
            <p className="rv-creative-footer__closing">
              KEEP <span>MOVING.</span>
            </p>
          </div>
          <a href="#products" className="rv-btn">
            Shop Drop 04
            <ArrowRightIcon size={14} />
          </a>
        </div>

        <div className="rv-creative-footer__cols">
          <div>
            <p className="rv-footer-col-label">Navigate</p>
            <div className="rv-footer-col-links">
              <a href="#collections">Categories</a>
              <a href="#products">Featured Drops</a>
              <a href="#statement">Our Story</a>
              <a href="#lookbook">The Roveo Edit</a>
            </div>
          </div>

          <div>
            <p className="rv-footer-col-label">Silhouettes</p>
            <div className="rv-footer-col-links">
              {roveoProducts.map((p) => (
                <a key={p.id} href="#products">
                  {p.name}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="rv-footer-col-label">Connect</p>
            <div className="rv-footer-col-links">
              <a href="#social">Instagram · {roveoMeta.instagramHandle}</a>
              <Link href="/">← Back to The Everyday Atlas</Link>
              <div className="ea-footer-logo-plate" style={{ marginTop: 12, marginBottom: 0 }}>
                <img src={roveoMeta.logo} alt={roveoMeta.name} style={{ height: 28 }} />
              </div>
            </div>
          </div>
        </div>

        <p className="rv-oversized-wordmark" aria-hidden="true">
          ROVEO
        </p>

        <div className="rv-creative-footer__bottom">
          <span>{roveoMeta.tagline}</span>
          <span>
            Roveo is a fictional footwear brand concept created for The Everyday Atlas portfolio.
          </span>
        </div>
      </div>
    </footer>
  );
}
