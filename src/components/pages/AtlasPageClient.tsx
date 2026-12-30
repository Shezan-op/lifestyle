"use client";

import React from "react";
import Link from "next/link";
import {
  atlasCapabilities,
  atlasGateways,
  atlasHeroMedia,
} from "@/data/atlas";
import { AtlasNav } from "@/components/portfolio/AtlasNav";
import { AtlasCreativeFooter } from "@/components/portfolio/AtlasCreativeFooter";
import { BrandConceptsShowcase } from "@/components/concepts/BrandConceptsShowcase";
import { brandConcepts } from "@/data/concepts";
import { EditorialImage } from "@/components/common/EditorialImage";
import { Reveal } from "@/components/common/Reveal";
import { ArrowRightIcon } from "@/components/brand/BrandMotifs";
import { useBrandTransition } from "@/components/transitions/BrandTransitionProvider";

export function AtlasPageClient() {
  const { navigateToBrand } = useBrandTransition();
  return (
    <div data-brand="atlas">
      <AtlasNav />

      <main id="main-content">
        {/* SECTION 2: HERO */}
        <section className="atlas-hero">
          <div className="ea-container">
            <div className="atlas-hero__grid">
              <Reveal>
                <p className="atlas-eyebrow">
                  A curated collection of lifestyle experiences
                </p>
                <h1 className="atlas-hero__title">
                  Everyday life.
                  <br />
                  Extraordinary identities.
                </h1>
                <p className="atlas-hero__subcopy">
                  Explore four distinct lifestyle brands, each built with its own
                  story, visual language, digital presence and creative direction.
                </p>
                <div className="atlas-hero__actions">
                  <a href="#collection" className="atlas-cta-btn">
                    Explore the collection
                    <ArrowRightIcon size={15} />
                  </a>
                  <a href="#experience" className="atlas-cta-ghost">
                    Discover our approach
                  </a>
                </div>
              </Reveal>

              <div className="atlas-collage" aria-label="Collage of all four lifestyle worlds">
                <span className="atlas-collage__numeral" aria-hidden="true">04</span>

                <EditorialImage
                  src={atlasHeroMedia.fashion.src}
                  alt={atlasHeroMedia.fashion.alt}
                  shape="arch"
                  className="atlas-collage__item atlas-collage__item--fashion"
                  objectPosition="50% 18%"
                  priority
                  placeholderEyebrow="01 · FASHION"
                  placeholderLabel="Taarika Loom"
                />

                <EditorialImage
                  src={atlasHeroMedia.skincare.src}
                  alt={atlasHeroMedia.skincare.alt}
                  shape="organic"
                  className="atlas-collage__item atlas-collage__item--skincare"
                  priority
                  placeholderEyebrow="02 · SKINCARE"
                  placeholderLabel="Ovelle Skin"
                />

                <EditorialImage
                  src={atlasHeroMedia.footwear.src}
                  alt={atlasHeroMedia.footwear.alt}
                  shape="slant"
                  className="atlas-collage__item atlas-collage__item--footwear"
                  priority
                  placeholderEyebrow="03 · FOOTWEAR"
                  placeholderLabel="Roveo"
                />

                <EditorialImage
                  src={atlasHeroMedia.interiors.src}
                  alt={atlasHeroMedia.interiors.alt}
                  shape="circle"
                  className="atlas-collage__item atlas-collage__item--interiors"
                  priority
                  placeholderEyebrow="04 · LIVING"
                  placeholderLabel="Niva Objects"
                />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: FOUR BRAND GATEWAYS */}
        <section id="collection" className="atlas-collection">
          <div className="ea-container">
            <div className="atlas-section-head">
              <h2>Four worlds. One destination.</h2>
              <p>Every category deserves an identity of its own.</p>
            </div>

            <div className="atlas-gateways">
              {atlasGateways.map((brand, idx) => {
                const isReverse = idx % 2 === 1;
                const primaryShape =
                  brand.variant === "taarika"
                    ? "arch"
                    : brand.variant === "ovelle"
                      ? "organic"
                      : brand.variant === "roveo"
                        ? "slant"
                        : "arch";
                const secondaryShape =
                  brand.variant === "taarika"
                    ? "circle"
                    : brand.variant === "ovelle"
                      ? "circle"
                      : brand.variant === "roveo"
                        ? "rect"
                        : "organic";

                return (
                  <Reveal key={brand.id} delay={idx * 60}>
                    <Link
                      href={brand.route}
                      className={`atlas-gateway atlas-gateway--${brand.variant} ${isReverse ? "atlas-gateway--reverse" : ""}`}
                      style={{ ["--gateway-accent" as string]: brand.accentHex }}
                      onClick={(e) => navigateToBrand(brand.route, e)}
                    >
                      <div className="atlas-gateway__visual">
                        {brand.variant === "ovelle" && (
                          <div className="atlas-gateway__blob" aria-hidden="true" />
                        )}
                        {brand.variant === "roveo" && (
                          <div className="atlas-gateway__ring" aria-hidden="true" />
                        )}
                        <EditorialImage
                          src={brand.image}
                          alt={brand.imageAlt}
                          shape={primaryShape}
                          className="atlas-gateway__primary-img"
                          objectPosition={brand.variant === "taarika" ? "50% 18%" : "50% 50%"}
                          placeholderEyebrow={`${brand.index} · ${brand.category}`}
                          placeholderLabel={brand.name}
                        />
                        {brand.secondaryImage && (
                          <EditorialImage
                            src={brand.secondaryImage}
                            alt={brand.secondaryImageAlt || brand.name}
                            shape={secondaryShape}
                            className="atlas-gateway__secondary-img"
                            placeholderEyebrow="DETAIL"
                            placeholderLabel={brand.name}
                          />
                        )}
                      </div>

                      <div className="atlas-gateway__content">
                        <span className="atlas-gateway__index">{brand.index}</span>
                        <span className="atlas-gateway__cat">{brand.category}</span>
                        <h3 className="atlas-gateway__name">{brand.name}</h3>
                        <p className="atlas-gateway__tagline">{brand.tagline}</p>
                        <p className="atlas-gateway__philosophy">{brand.philosophy}</p>
                        <span className="atlas-gateway__cta">
                          Explore Brand
                          <ArrowRightIcon size={15} />
                        </span>
                      </div>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 4: THE EXPERIENCE */}
        <section id="experience" className="atlas-experience">
          <div className="ea-container">
            <Reveal>
              <p className="atlas-eyebrow">The experience</p>
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 500,
                  fontSize: "clamp(2.4rem, 4.8vw, 4.2rem)",
                  lineHeight: 1.02,
                  maxWidth: "18ch",
                }}
              >
                More than just a beautiful website.
              </h2>
            </Reveal>

            <div className="atlas-capabilities">
              {atlasCapabilities.map((cap, idx) => (
                <Reveal key={cap.index} delay={idx * 45}>
                  <div className="atlas-capability">
                    <span className="atlas-capability__num">{cap.index}</span>
                    <h3 className="atlas-capability__title">{cap.title}</h3>
                    <p className="atlas-capability__detail">{cap.detail}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: CLOSING STATEMENT */}
        <section className="atlas-closing">
          <div className="ea-container">
            <Reveal>
              <h2>
                Great brands don&apos;t just sell things. They create worlds people
                want to enter.
              </h2>
              <p>
                Explore the collection and experience how strategy, creativity and
                digital design come together.
              </p>
              <a href="#collection" className="atlas-cta-btn">
                Explore all four worlds
                <ArrowRightIcon size={15} />
              </a>
            </Reveal>
          </div>
        </section>
        {/* BRAND GROWTH CONCEPTS (Extracted from reference chapters 01–06) */}
        <BrandConceptsShowcase config={brandConcepts.atlas} />
      </main>

      {/* SECTION 6: CREATIVE CARTOGRAPHIC FOOTER */}
      <AtlasCreativeFooter />
    </div>
  );
}
