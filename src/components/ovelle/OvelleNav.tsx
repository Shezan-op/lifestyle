"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ovelleMeta, ovelleNav } from "@/data/ovelle";
import { ArrowLeftIcon, MenuIcon } from "@/components/brand/BrandMotifs";

export function OvelleNav() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="ov-float-wrap" aria-label="Ovelle Skin navigation">
        {/* Detached Atlas Orb */}
        <Link href="/" className="ov-float-atlas" aria-label="Back to The Everyday Atlas">
          <ArrowLeftIcon size={12} />
          <span>Atlas</span>
        </Link>

        {/* Floating Frosted Botanical Pill Island */}
        <div className="ov-float-dock">
          <Link href="/ovelle-skin" className="ov-float-logo" aria-label={ovelleMeta.name}>
            <img src={ovelleMeta.logo} alt={ovelleMeta.name} />
          </Link>

          <nav className="ov-float-links" aria-label="Primary">
            {ovelleNav.map((link, i) => (
              <React.Fragment key={link.href}>
                {i > 0 && <span className="ov-float-dot" aria-hidden="true" />}
                <a href={link.href}>{link.label}</a>
              </React.Fragment>
            ))}
          </nav>

          <a href="#arc-hero" className="ov-float-cta">
            Discover
          </a>

          <button
            type="button"
            className="ov-float-mobile-btn"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
          >
            <MenuIcon />
          </button>
        </div>
      </header>

      {open && (
        <div className="ea-mobile-drawer" role="dialog" aria-modal="true" aria-label="Ovelle Skin menu">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <img src={ovelleMeta.logo} alt={ovelleMeta.name} style={{ height: 30, objectFit: "contain" }} />
            <button type="button" className="ea-modal__close" style={{ position: "static", margin: 0, float: "none" }} aria-label="Close menu" onClick={() => setOpen(false)}>
              ×
            </button>
          </div>
          <div className="ea-mobile-drawer__links">
            {ovelleNav.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>
            ))}
            <Link href="/" onClick={() => setOpen(false)}>← Back to The Everyday Atlas</Link>
          </div>
        </div>
      )}
    </>
  );
}
