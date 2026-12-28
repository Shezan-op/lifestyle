"use client";

import React, { useState } from "react";
import Link from "next/link";
import { nivaMeta, nivaNav, nivaProducts } from "@/data/niva";
import { ArrowLeftIcon } from "@/components/brand/BrandMotifs";

export function NivaNav() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Minimal Corner Marks — Zero Horizontal Bar */}
      <header className="nv-mono-top" aria-label="Niva Objects navigation">
        <div className="nv-mono-brand">
          <Link href="/niva-objects" className="nv-mono-logo" aria-label={nivaMeta.name}>
            <img src={nivaMeta.logo} alt={nivaMeta.name} />
          </Link>
          <Link href="/" className="nv-mono-back">
            <ArrowLeftIcon size={10} />
            <span>The Everyday Atlas</span>
          </Link>
        </div>

        <button
          type="button"
          className="nv-mono-menu-orb"
          aria-label="Open gallery index"
          aria-expanded={open}
          onClick={() => setOpen(true)}
        >
          <span className="nv-mono-menu-lines" aria-hidden="true">
            <i />
            <i />
          </span>
          <span className="nv-mono-menu-word">Index</span>
        </button>
      </header>

      {/* Fixed Right-Edge Vertical Architectural Spine (Desktop) */}
      <nav className="nv-spine-rail" aria-label="Section index">
        <span className="nv-spine-tag">NO. 04</span>
        <div className="nv-spine-links">
          {nivaNav.map((link, idx) => (
            <a key={link.href} href={link.href} className="nv-spine-link">
              <span>0{idx + 1}</span>
              <small>{link.label}</small>
            </a>
          ))}
        </div>
        <a href="#main-content" className="nv-spine-top" aria-label="Scroll to top">
          ↑
        </a>
      </nav>

      {/* Full-Screen Split Gallery Index Drawer */}
      {open && (
        <div
          className="nv-index-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Niva Objects gallery index"
        >
          <div className="nv-index-left">
            <div className="nv-index-header">
              <img src={nivaMeta.logo} alt={nivaMeta.name} style={{ height: 48, objectFit: "contain" }} />
              <button
                type="button"
                className="nv-index-close"
                aria-label="Close gallery index"
                onClick={() => setOpen(false)}
              >
                Close ×
              </button>
            </div>

            <div className="nv-index-links">
              {nivaNav.map((link, idx) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="nv-index-link"
                  onClick={() => setOpen(false)}
                >
                  <span className="nv-index-num">0{idx + 1}</span>
                  <span className="nv-index-title">{link.label}</span>
                </a>
              ))}
            </div>

            <div className="nv-index-foot">
              <Link href="/" onClick={() => setOpen(false)}>
                ← Return to The Everyday Atlas
              </Link>
              <span>{nivaMeta.instagramHandle}</span>
            </div>
          </div>

          <div className="nv-index-right">
            <p className="nv-index-right-label">SIGNATURE OBJECTS</p>
            <div className="nv-index-objects">
              {nivaProducts.map((p) => (
                <a
                  key={p.id}
                  href="#objects"
                  className="nv-index-obj"
                  onClick={() => setOpen(false)}
                >
                  <img src={p.mainImage} alt={p.imageAlt} />
                  <span>{p.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
