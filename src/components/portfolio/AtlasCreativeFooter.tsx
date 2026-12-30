"use client";

import React from "react";
import Link from "next/link";
import { atlasGateways, atlasMeta } from "@/data/atlas";
import { ArrowRightIcon } from "@/components/brand/BrandMotifs";
import { useBrandTransition } from "@/components/transitions/BrandTransitionProvider";

export function AtlasCreativeFooter() {
  const { navigateToBrand } = useBrandTransition();
  return (
    <footer className="atlas-book-footer">
      <div className="ea-container-wide">
        <div className="atlas-book-spread">
          {/* Left Page — Warm Parchment Manifesto Folio */}
          <div className="atlas-book-page atlas-book-page--left">
            <span className="atlas-book-label">COLOPHON · VOL. 04</span>
            <h2 className="atlas-book-statement">
              Every ordinary day holds a world worth designing.
            </h2>
            <p className="atlas-book-copy">{atlasMeta.tagline}</p>

            <div className="atlas-book-meta">
              <a href="#collection">↑ Back to Collection</a>
              <a href="#experience">Capabilities</a>
            </div>

            <p className="atlas-book-disclaimer">{atlasMeta.disclaimer}</p>
          </div>

          {/* Right Page — Charcoal Interactive Brand Ledger */}
          <div className="atlas-book-page atlas-book-page--right">
            <span className="atlas-book-label atlas-book-label--light">
              DIRECTORY OF WORLDS
            </span>

            <div className="atlas-ledger">
              {atlasGateways.map((brand) => (
                <Link
                  key={brand.id}
                  href={brand.route}
                  className="atlas-ledger-row"
                  style={{ ["--row-accent" as string]: brand.accentHex }}
                  onClick={(e) => navigateToBrand(brand.route, e)}
                >
                  <span className="atlas-ledger-num">{brand.index}</span>
                  <div className="atlas-ledger-info">
                    <strong>{brand.name}</strong>
                    <small>{brand.category}</small>
                  </div>
                  <span className="atlas-ledger-arrow" aria-hidden="true">
                    <ArrowRightIcon size={16} />
                  </span>
                </Link>
              ))}
            </div>

            <p className="atlas-book-signoff">
              THE EVERYDAY ATLAS · INDEPENDENT CONCEPT COLLECTION
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
