import React from "react";
import Link from "next/link";
import { ovelleMeta, ovelleProducts } from "@/data/ovelle";

export function OvelleCreativeFooter() {
  return (
    <footer className="ov-creative-footer">
      {/* Subtle oversized botanical leaf motif */}
      <svg
        className="ov-footer-leaf"
        viewBox="0 0 420 420"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M70 360 C 90 190, 210 80, 370 50 C 340 210, 230 330, 70 360 Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M70 360 C 170 250, 250 170, 370 50"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.7"
        />
        <path
          d="M170 250 C 175 190, 210 155, 255 140"
          stroke="currentColor"
          strokeWidth="0.9"
          opacity="0.5"
        />
        <path
          d="M220 200 C 260 215, 290 200, 315 170"
          stroke="currentColor"
          strokeWidth="0.9"
          opacity="0.5"
        />
      </svg>

      <div className="ea-container ov-creative-footer__inner">
        <p className="ov-creative-footer__closing">
          Make room for a more thoughtful routine.
        </p>

        <div className="ov-creative-footer__cols">
          <div>
            <p className="ov-footer-col-label">Explore</p>
            <div className="ov-footer-col-links">
              <a href="#arc-hero">The Essentials</a>
              <a href="#philosophy">Our Philosophy</a>
              <a href="#routine">The Routine</a>
              <a href="#ingredients">Ingredients</a>
              <a href="#reviews">Reviews</a>
            </div>
          </div>

          <div>
            <p className="ov-footer-col-label">Products</p>
            <div className="ov-footer-col-links">
              {ovelleProducts.slice(0, 5).map((p) => (
                <a key={p.id} href="#arc-hero">
                  {p.name}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="ov-footer-col-label">Connect</p>
            <div className="ov-footer-col-links">
              <a href="#social">Instagram · {ovelleMeta.instagramHandle}</a>
              <a href="#newsletter">Join the Newsletter</a>
              <Link href="/">← Back to The Everyday Atlas</Link>
            </div>
          </div>
        </div>

        {/* Oversized Brand Wordmark */}
        <p className="ov-oversized-wordmark" aria-hidden="true">
          OVELLE
        </p>

        <div className="ov-creative-footer__bottom">
          <span>{ovelleMeta.tagline}</span>
          <span>
            Ovelle Skin is a fictional brand concept created for a creative portfolio
            demonstration.
          </span>
        </div>
      </div>
    </footer>
  );
}
