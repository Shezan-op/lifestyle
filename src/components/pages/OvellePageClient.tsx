"use client";

import React, { useState } from "react";
import {
  ovelleIngredients,
  ovelleMeta,
  ovellePhilosophy,
  ovelleProducts,
  ovelleRoutineSteps,
  ovelleSocial,
  ovelleTestimonials,
  ovelleTextures,
  ovelleWhyPillars,
  OvelleProduct,
} from "@/data/ovelle";
import { OvelleNav } from "@/components/ovelle/OvelleNav";
import { EditorialImage } from "@/components/common/EditorialImage";
import { Reveal } from "@/components/common/Reveal";
import { ArcCarousel } from "@/components/ovelle/ArcCarousel";
import { ExpandedProductDetails } from "@/components/ovelle/ExpandedProductDetails";
import { OvelleReviewsSlider } from "@/components/ovelle/OvelleReviewsSlider";
import { OvelleNewsletter } from "@/components/ovelle/OvelleNewsletter";
import { OvelleCreativeFooter } from "@/components/ovelle/OvelleCreativeFooter";
import { BrandConceptsShowcase } from "@/components/concepts/BrandConceptsShowcase";
import { brandConcepts } from "@/data/concepts";
import { SocialShowcase } from "@/components/social/SocialShowcase";
import { OvelleWaveDivider } from "@/components/brand/BrandMotifs";

export function OvellePageClient() {
  const [activeRoutineIdx, setActiveRoutineIdx] = useState(0);
  const [modalProduct, setModalProduct] = useState<OvelleProduct | null>(null);

  const currentStep = ovelleRoutineSteps[activeRoutineIdx] || ovelleRoutineSteps[0];
  const stepProducts = ovelleProducts.filter((p) =>
    currentStep.productIds.includes(p.id)
  );

  return (
    <div data-brand="ovelle">
      {/* SECTION 1: HEADER */}
      <OvelleNav />

      <main id="main-content">
        {/* SECTION 2: EIGHT-PRODUCT ARC CAROUSEL HERO */}
        <ArcCarousel products={ovelleProducts} />

        <OvelleWaveDivider className="ov-wave" />

        {/* SECTION 3: BRAND PHILOSOPHY */}
        <section id="philosophy" className="ov-philosophy">
          <div className="ea-container ov-philosophy__grid">
            <Reveal>
              <p className="ov-eyebrow">Our philosophy</p>
              <h2 className="ov-section-title">{ovellePhilosophy.heading}</h2>
              <p style={{ color: "var(--ink-soft)", maxWidth: "46ch", fontSize: "1.02rem" }}>
                {ovellePhilosophy.intro}
              </p>
            </Reveal>

            <div className="ov-pillar-list">
              {ovellePhilosophy.pillars.map((pillar) => (
                <div key={pillar.index} className="ov-pillar">
                  <span className="ov-pillar__num">{pillar.index}</span>
                  <div>
                    <h3>{pillar.title}</h3>
                    <p style={{ color: "var(--ink-soft)", fontSize: "0.94rem" }}>
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4: THE DAILY ROUTINE */}
        <section id="routine" className="ov-routine">
          <div className="ea-container">
            <p className="ov-eyebrow">Daily routine sequence</p>
            <h2 className="ov-section-title">Three steps. A little more clarity.</h2>

            <div className="ov-routine__grid">
              <div
                className="ov-routine__steps"
                role="tablist"
                aria-label="Three-step daily skincare routine"
                aria-orientation="vertical"
              >
                {ovelleRoutineSteps.map((step, idx) => (
                  <button
                    key={step.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeRoutineIdx}
                    className="ov-routine__tab"
                    onClick={() => setActiveRoutineIdx(idx)}
                  >
                    <span className="ov-routine__tab-meta">
                      <span>Step {step.stepNumber}</span>
                      <span>{step.timeOfDay}</span>
                    </span>
                    <span className="ov-routine__tab-title">{step.stage}</span>
                  </button>
                ))}
              </div>

              <div className="ov-routine__panel" role="tabpanel">
                <EditorialImage
                  src={currentStep.image}
                  alt={currentStep.imageAlt}
                  className="ov-routine__panel-img"
                />
                <div>
                  <p style={{ fontSize: "0.72rem", letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--accent)", marginBottom: 8 }}>
                    {currentStep.timeOfDay}
                  </p>
                  <h3 className="ov-routine__panel-title">{currentStep.title}</h3>
                  <p style={{ fontSize: "0.95rem", lineHeight: 1.65, opacity: 0.9 }}>
                    {currentStep.summary}
                  </p>
                  <div className="ov-routine__linked">
                    {stepProducts.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        className="ov-routine__pill"
                        onClick={() => setModalProduct(p)}
                      >
                        Explore {p.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: INGREDIENT SPOTLIGHT */}
        <section id="ingredients" className="ov-ingredients">
          <div className="ea-container">
            <p className="ov-eyebrow">Ingredient education</p>
            <h2 className="ov-section-title">Know what goes into your routine.</h2>

            <div className="ov-ing-grid">
              {ovelleIngredients.map((item) => (
                <div key={item.id} className="ov-ing-item">
                  <EditorialImage
                    src={item.image}
                    alt={item.imageAlt}
                    className="ov-ing-item__img"
                  />
                  <h3 className="ov-ing-item__title">{item.title}</h3>
                  <p className="ov-ing-item__desc">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 6: TEXTURE STORIES */}
        <section className="ov-textures">
          <div className="ea-container">
            <p className="ov-eyebrow">Sensory study</p>
            <h2 className="ov-section-title">Care in every detail.</h2>

            <div className="ov-tex-grid">
              {ovelleTextures.map((tex) => (
                <figure key={tex.id} className="ov-tex-card" style={{ margin: 0 }}>
                  <EditorialImage
                    src={tex.image}
                    alt={tex.alt}
                    className="ov-tex-card__img"
                  />
                  <figcaption>
                    <strong style={{ display: "block", fontFamily: "var(--font-display)", fontSize: "1.35rem", color: "var(--primary)" }}>
                      {tex.title}
                    </strong>
                    <span style={{ fontSize: "0.84rem", color: "var(--muted)" }}>
                      {tex.subtitle}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 7: WHY OVELLE */}
        <section className="ov-why">
          <div className="ea-container">
            <p className="ov-eyebrow">Why Ovelle</p>
            <h2 className="ov-section-title">Less noise. More intention.</h2>

            <div className="ov-why-list">
              {ovelleWhyPillars.map((item) => (
                <div key={item.index} className="ov-why-row">
                  <span className="ov-why-num">{item.index}</span>
                  <h3>{item.statement}</h3>
                  <p>{item.note}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 8: TESTIMONIALS & REVIEWS */}
        <section id="reviews" className="ov-reviews-section">
          <div className="ea-container">
            <p className="ov-eyebrow">Community notes · Illustrative content</p>
            <h2 className="ov-section-title">Little rituals. Thoughtful moments.</h2>

            <OvelleReviewsSlider reviews={ovelleTestimonials} />
          </div>
        </section>

        {/* SECTION 9: SOCIAL MEDIA SHOWCASE */}
        <SocialShowcase
          sectionClass="ov-social"
          eyebrow="Community & diary"
          heading="The Ovelle skin diary."
          subheading="Calm daily notes"
          handle={ovelleMeta.instagramHandle}
          brandName={ovelleMeta.name}
          items={ovelleSocial}
        />

        {/* SECTION 10: NEWSLETTER / COMMUNITY */}
        <OvelleNewsletter />

        {/* BRAND GROWTH CONCEPTS */}
        <BrandConceptsShowcase config={brandConcepts.ovelle} />
      </main>

      {/* SECTION 11: CREATIVE FOOTER */}
      <OvelleCreativeFooter />

      {modalProduct && (
        <ExpandedProductDetails
          product={modalProduct}
          allProducts={ovelleProducts}
          onClose={() => setModalProduct(null)}
          onSelectRelated={(next) => setModalProduct(next)}
        />
      )}
    </div>
  );
}
