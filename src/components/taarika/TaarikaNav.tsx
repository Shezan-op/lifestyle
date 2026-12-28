"use client";

import React, { useState } from "react";
import Link from "next/link";
import { taarikaMeta, taarikaNav } from "@/data/taarika";
import { ArrowLeftIcon, MenuIcon } from "@/components/brand/BrandMotifs";

export function TaarikaNav() {
  const [open, setOpen] = useState(false);
  const leftLinks = taarikaNav.slice(0, 2);
  const rightLinks = taarikaNav.slice(2);

  return (
    <>
      <header className="tl-atelier-nav" aria-label="Taarika Loom navigation">
        <div className="tl-atelier-nav__rule" aria-hidden="true" />
        <div className="ea-container-wide tl-atelier-nav__inner">
          <div className="tl-atelier-nav__side tl-atelier-nav__side--left">
            <Link href="/" className="tl-atelier-back">
              <ArrowLeftIcon size={11} />
              <span>Atlas</span>
            </Link>
            <nav className="tl-atelier-links" aria-label="Left navigation">
              {leftLinks.map((link) => (
                <a key={link.href} href={link.href}>
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Signature Centered Arch Crest Logo */}
          <Link href="/taarika-loom" className="tl-atelier-arch-logo" aria-label={taarikaMeta.name}>
            <img src={taarikaMeta.logo} alt={taarikaMeta.name} />
          </Link>

          <div className="tl-atelier-nav__side tl-atelier-nav__side--right">
            <nav className="tl-atelier-links" aria-label="Right navigation">
              {rightLinks.map((link) => (
                <a key={link.href} href={link.href}>
                  {link.label}
                </a>
              ))}
            </nav>
            <a href="#signature" className="tl-atelier-cta">
              <span className="tl-atelier-cta__dot" aria-hidden="true" />
              Explore
            </a>
          </div>

          <button
            type="button"
            className="tl-atelier-mobile-btn"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
          >
            <MenuIcon />
          </button>
        </div>
      </header>

      {open && (
        <div className="ea-mobile-drawer" role="dialog" aria-modal="true" aria-label="Taarika Loom menu">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <img src={taarikaMeta.logo} alt={taarikaMeta.name} style={{ height: 38, objectFit: "contain" }} />
            <button type="button" className="ea-modal__close" style={{ position: "static", margin: 0, float: "none" }} aria-label="Close menu" onClick={() => setOpen(false)}>
              ×
            </button>
          </div>
          <div className="ea-mobile-drawer__links">
            {taarikaNav.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>
            ))}
            <Link href="/" onClick={() => setOpen(false)}>← Back to The Everyday Atlas</Link>
          </div>
        </div>
      )}
    </>
  );
}
