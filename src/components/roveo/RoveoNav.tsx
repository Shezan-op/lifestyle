"use client";

import React, { useState } from "react";
import Link from "next/link";
import { roveoMeta, roveoNav } from "@/data/roveo";
import { ArrowLeftIcon, ArrowRightIcon, MenuIcon } from "@/components/brand/BrandMotifs";

export function RoveoNav() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="rv-hud-nav" aria-label="Roveo navigation">
        {/* Corner 1: Angled Logo + Atlas Plate */}
        <div className="rv-hud-left">
          <Link href="/" className="rv-hud-atlas" aria-label="Back to The Everyday Atlas">
            <ArrowLeftIcon size={11} />
            <span>ATLAS</span>
          </Link>
          <Link href="/roveo" className="rv-hud-logo" aria-label={roveoMeta.name}>
            <img src={roveoMeta.logo} alt={roveoMeta.name} />
          </Link>
        </div>

        {/* Center Floating Carbon Track Strip */}
        <nav className="rv-hud-center" aria-label="Primary">
          {roveoNav.map((link, idx) => (
            <a key={link.href} href={link.href} className="rv-hud-link">
              <span className="rv-hud-num">0{idx + 1}</span>
              <span>{link.label}</span>
            </a>
          ))}
        </nav>

        {/* Corner 2: Slanted Electric-Lime Trigger */}
        <div className="rv-hud-right">
          <a href="#products" className="rv-hud-cta">
            <span>Drop 04</span>
            <ArrowRightIcon size={13} />
          </a>
          <button
            type="button"
            className="rv-hud-mobile-btn"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
          >
            <MenuIcon />
          </button>
        </div>
      </header>

      {open && (
        <div className="ea-mobile-drawer" role="dialog" aria-modal="true" aria-label="Roveo menu">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <img src={roveoMeta.logo} alt={roveoMeta.name} style={{ height: 30, objectFit: "contain" }} />
            <button type="button" className="ea-modal__close" style={{ position: "static", margin: 0, float: "none" }} aria-label="Close menu" onClick={() => setOpen(false)}>
              ×
            </button>
          </div>
          <div className="ea-mobile-drawer__links">
            {roveoNav.map((link, idx) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
                0{idx + 1} · {link.label}
              </a>
            ))}
            <Link href="/" onClick={() => setOpen(false)}>← Back to The Everyday Atlas</Link>
          </div>
        </div>
      )}
    </>
  );
}
