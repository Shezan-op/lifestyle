"use client";

import React, { useState } from "react";
import Link from "next/link";
import { NavLinkItem } from "@/types/brand";
import { ArrowLeftIcon, MenuIcon } from "@/components/brand/BrandMotifs";

interface BrandHeaderProps {
  brand: "atlas" | "taarika" | "ovelle" | "roveo" | "niva";
  logo: string;
  logoSrc?: string;
  logoHeight?: number;
  homeHref: string;
  navLinks: NavLinkItem[];
  ctaLabel: string;
  ctaHref: string;
  showBackToAtlas?: boolean;
}

export function BrandHeader({
  brand,
  logo,
  logoSrc,
  logoHeight = 36,
  homeHref,
  navLinks,
  ctaLabel,
  ctaHref,
  showBackToAtlas = true,
}: BrandHeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const prefix =
    brand === "atlas"
      ? "atlas"
      : brand === "taarika"
        ? "tl"
        : brand === "ovelle"
          ? "ov"
          : brand === "roveo"
            ? "rv"
            : "nv";

  return (
    <>
      <header className={`${prefix}-header`}>
        <div className={`ea-container ${prefix}-header__inner`}>
          <div className={brand === "atlas" ? "" : `${prefix}-${brand === "taarika" ? "header__left" : "left"}`}>
            {showBackToAtlas && brand !== "atlas" && (
              <Link
                href="/"
                className={brand === "taarika" ? "tl-back-link" : `${prefix}-back`}
              >
                <ArrowLeftIcon size={12} />
                <span>Atlas</span>
              </Link>
            )}
            <Link
              href={homeHref}
              className={brand === "atlas" ? "atlas-wordmark" : `${prefix}-logo`}
              aria-label={logo}
            >
              {logoSrc ? (
                <img
                  src={logoSrc}
                  alt={logo}
                  className="brand-header-logo-img"
                  style={{ height: logoHeight, width: "auto", objectFit: "contain", display: "block" }}
                />
              ) : (
                logo
              )}
            </Link>
          </div>

          <nav className={`${prefix}-nav`} aria-label={`${logo} navigation`}>
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href={ctaHref}
            className={`${prefix}-${brand === "atlas" ? "cta-btn" : "btn"} ${prefix}-header__cta`}
          >
            {ctaLabel}
          </a>

          <button
            type="button"
            className={`${prefix}-menu-btn`}
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen(true)}
          >
            <MenuIcon />
          </button>
        </div>
      </header>

      {drawerOpen && (
        <div className="ea-mobile-drawer" role="dialog" aria-modal="true" aria-label="Mobile menu">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            {logoSrc ? (
              <img
                src={logoSrc}
                alt={logo}
                style={{ height: Math.min(logoHeight, 40), width: "auto", objectFit: "contain" }}
              />
            ) : (
              <span style={{ fontFamily: "var(--font-display)", fontSize: "1.25rem", letterSpacing: "0.14em" }}>
                {logo}
              </span>
            )}
            <button
              type="button"
              className="ea-modal__close"
              style={{ position: "static", margin: 0, float: "none" }}
              aria-label="Close navigation menu"
              onClick={() => setDrawerOpen(false)}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                <path d="M3 3l10 10M13 3L3 13" />
              </svg>
            </button>
          </div>

          <div className="ea-mobile-drawer__links">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setDrawerOpen(false)}
              >
                {link.label}
              </a>
            ))}
            {showBackToAtlas && brand !== "atlas" && (
              <Link href="/" onClick={() => setDrawerOpen(false)}>
                ← Back to The Everyday Atlas
              </Link>
            )}
          </div>

          <a
            href={ctaHref}
            onClick={() => setDrawerOpen(false)}
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              minHeight: 52,
              background: "var(--primary)",
              color: "var(--on-primary)",
              textDecoration: "none",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              fontSize: "0.82rem",
            }}
          >
            {ctaLabel}
          </a>
        </div>
      )}
    </>
  );
}
