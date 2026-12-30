"use client";

import React, { useState } from "react";
import Link from "next/link";
import { atlasGateways, atlasMeta, atlasNav } from "@/data/atlas";
import { ArrowRightIcon, MenuIcon } from "@/components/brand/BrandMotifs";
import { useBrandTransition } from "@/components/transitions/BrandTransitionProvider";

export function AtlasNav() {
  const [open, setOpen] = useState(false);
  const { navigateToBrand } = useBrandTransition();

  return (
    <>
      <header className="atlas-nav-float" aria-label="The Everyday Atlas navigation">
        {/* Left Island: Compass Medallion + Atlas Coordinates */}
        <Link href="/" className="atlas-nav-compass" aria-label="The Everyday Atlas home">
          <span className="atlas-nav-star" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10 0l2.2 7.8L20 10l-7.8 2.2L10 20l-2.2-7.8L0 10l7.8-2.2z" />
            </svg>
          </span>
          <span className="atlas-nav-coords">
            <strong>ATLAS</strong>
            <small>VOL. 04 · 04 WORLDS</small>
          </span>
        </Link>

        {/* Center Island: Editorial Capsule */}
        <nav className="atlas-nav-capsule" aria-label="Primary">
          <span className="atlas-nav-wordmark">{atlasMeta.name}</span>
          <span className="atlas-nav-sep" aria-hidden="true" />
          {atlasNav.map((link) => (
            <a key={link.href} href={link.href} className="atlas-nav-link">
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Island: 4-Color Swatch Strip + Terracotta Ticket */}
        <div className="atlas-nav-right">
          <div className="atlas-nav-swatches" aria-label="Jump to brand">
            {atlasGateways.map((brand) => (
              <Link
                key={brand.id}
                href={brand.route}
                title={brand.name}
                aria-label={`Visit ${brand.name}`}
                className="atlas-nav-swatch"
                style={{ background: brand.accentHex }}
                onClick={(e) => navigateToBrand(brand.route, e)}
              />
            ))}
          </div>
          <a href="#collection" className="atlas-nav-ticket">
            <span>04 Worlds</span>
            <ArrowRightIcon size={13} />
          </a>
          <button
            type="button"
            className="atlas-nav-mobile-btn"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
          >
            <MenuIcon />
          </button>
        </div>
      </header>

      {open && (
        <div className="ea-mobile-drawer" role="dialog" aria-modal="true" aria-label="The Everyday Atlas menu">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", letterSpacing: "0.14em" }}>
              {atlasMeta.name}
            </span>
            <button type="button" className="ea-modal__close" style={{ position: "static", margin: 0, float: "none" }} aria-label="Close menu" onClick={() => setOpen(false)}>
              ×
            </button>
          </div>
          <div className="ea-mobile-drawer__links">
            {atlasNav.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>
            ))}
            {atlasGateways.map((brand) => (
              <Link
                key={brand.id}
                href={brand.route}
                onClick={(e) => {
                  setOpen(false);
                  navigateToBrand(brand.route, e);
                }}
              >
                {brand.index} · {brand.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
