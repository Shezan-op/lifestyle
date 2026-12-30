"use client";

import React, { useState } from "react";
import {
  nivaHero,
  nivaMaterials,
  nivaMeta,
  nivaPhilosophy,
  nivaProducts,
  nivaRealSpaces,
  nivaSocial,
  nivaSpaces,
} from "@/data/niva";
import { formatINR, ProductItem } from "@/types/brand";
import { NivaNav } from "@/components/niva/NivaNav";
import { EditorialImage } from "@/components/common/EditorialImage";
import { Reveal } from "@/components/common/Reveal";
import { ProductDetailsModal } from "@/components/product/ProductDetailsModal";
import { SocialShowcase } from "@/components/social/SocialShowcase";
import { NivaCreativeFooter } from "@/components/niva/NivaCreativeFooter";
import { BrandConceptsShowcase } from "@/components/concepts/BrandConceptsShowcase";
import { brandConcepts } from "@/data/concepts";

export function NivaPageClient() {
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  return (
    <div data-brand="niva">
      <NivaNav />

      <main id="main-content">
        {/* SECTION 2: HERO */}
        <section className="nv-hero">
          <div className="ea-container nv-hero__grid">
            <Reveal>
              <p className="nv-eyebrow">{nivaHero.eyebrow}</p>
              <h1 className="nv-hero__title">
                {nivaHero.headline[0]}
                <br />
                {nivaHero.headline[1]}
              </h1>
              <p className="nv-hero__subcopy">{nivaHero.subcopy}</p>
              <div className="nv-hero__actions">
                <a href={nivaHero.primaryCta.href} className="nv-btn">
                  {nivaHero.primaryCta.label}
                </a>
                <a href={nivaHero.secondaryCta.href} className="nv-btn-text">
                  {nivaHero.secondaryCta.label}
                </a>
              </div>
            </Reveal>

            <div className="nv-hero__arch">
              <div className="nv-hero__arch-bg" aria-hidden="true" />
              <EditorialImage
                src={nivaHero.image}
                alt={nivaHero.imageAlt}
                className="nv-hero__arch-frame"
                priority
                placeholderEyebrow="NIVA OBJECTS · HERO"
                placeholderLabel="Make room for the little things."
                placeholderMeta="Warm architectural interior · burnt clay & sand"
              />
            </div>
          </div>
        </section>

        {/* SECTION 3: PHILOSOPHY */}
        <section id="philosophy" className="nv-philosophy">
          <div className="ea-container nv-phil-grid">
            <Reveal>
              <p className="nv-eyebrow">Our philosophy</p>
              <h2 className="nv-section-title">{nivaPhilosophy.heading}</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: "46ch", color: "var(--ink-soft)" }}>
                {nivaPhilosophy.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </Reveal>

            <EditorialImage
              src={nivaPhilosophy.image}
              alt={nivaPhilosophy.imageAlt}
              className="nv-phil-media"
              placeholderEyebrow="MATERIAL STUDY"
              placeholderLabel="Speckled Stoneware & Clay"
            />
          </div>
        </section>

        {/* SECTION 4: SHOP BY SPACE */}
        <section id="spaces" className="nv-spaces">
          <div className="ea-container">
            <p className="nv-eyebrow">Curated rooms</p>
            <h2 className="nv-section-title">Find a place for beautiful things.</h2>

            <div className="nv-spaces-grid">
              {nivaSpaces.map((space) => (
                <a key={space.id} href={space.targetSection} className="nv-space-item">
                  <EditorialImage
                    src={space.image}
                    alt={space.imageAlt}
                    shape={space.shape}
                    className="nv-space-item__img"
                    placeholderEyebrow={`SPACE ${space.index}`}
                    placeholderLabel={space.title}
                  />
                  <span style={{ fontSize: "0.72rem", letterSpacing: "0.14em", color: "var(--accent)" }}>
                    {space.index}
                  </span>
                  <h3 className="nv-space-item__title">{space.title}</h3>
                  <p style={{ fontSize: "0.92rem", color: "var(--ink-soft)" }}>
                    {space.description}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: SIGNATURE OBJECTS */}
        <section id="objects" className="nv-objects">
          <div className="ea-container">
            <p className="nv-eyebrow">Signature objects</p>
            <h2 className="nv-section-title">Small details. Big difference.</h2>

            <div className="nv-object-list">
              {nivaProducts.map((product) => (
                <article key={product.id} className="nv-object-row">
                  <div className="nv-object-row__media">
                    <EditorialImage
                      src={product.mainImage}
                      alt={product.imageAlt}
                      className="nv-object-row__img"
                      placeholderEyebrow={product.category}
                      placeholderLabel={product.name}
                    />
                  </div>
                  <div>
                    <p className="nv-eyebrow">{product.category}</p>
                    <h3 className="nv-object-row__name">{product.name}</h3>
                    <p className="nv-object-row__price">{formatINR(product.price)}</p>
                    <p style={{ color: "var(--ink-soft)", maxWidth: "42ch", marginBottom: 14 }}>
                      {product.description}
                    </p>
                    <p style={{ fontSize: "0.84rem", color: "var(--muted)" }}>
                      Finish / Material: {product.material}
                    </p>
                    <button
                      type="button"
                      className="nv-object-row__btn"
                      onClick={() => setSelectedProduct(product)}
                    >
                      View details
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 6: MATERIAL STORIES */}
        <section className="nv-materials">
          <div className="ea-container">
            <p className="nv-eyebrow">Surface & craft</p>
            <h2 className="nv-section-title">Beauty in the details.</h2>

            <div className="nv-mat-grid">
              {nivaMaterials.map((item) => (
                <div key={item.id}>
                  <EditorialImage
                    src={item.image}
                    alt={item.imageAlt}
                    className="nv-mat-item__img"
                    placeholderEyebrow={`MATERIAL ${item.index}`}
                    placeholderLabel={item.title}
                  />
                  <h3 className="nv-mat-item__title">{item.title}</h3>
                  <p style={{ fontSize: "0.92rem", color: "var(--ink-soft)" }}>
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 7: OBJECTS IN REAL SPACES */}
        <section id="real-spaces" className="nv-real-spaces">
          <div className="ea-container">
            <p className="nv-eyebrow">Living editorial</p>
            <h2 className="nv-section-title">Designed to belong.</h2>

            {nivaRealSpaces.map((space) => (
              <div key={space.id} className="nv-real-space">
                <EditorialImage
                  src={space.image}
                  alt={space.alt}
                  className="nv-real-space__img"
                  placeholderEyebrow={`ROOM ${space.index}`}
                  placeholderLabel={space.title}
                />
                <div>
                  <p style={{ fontSize: "0.72rem", letterSpacing: "0.18em", opacity: 0.78, marginBottom: 8 }}>
                    {space.index}
                  </p>
                  <h3 className="nv-real-space__title">{space.title}</h3>
                  <p style={{ opacity: 0.88 }}>{space.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 8: EDITORIAL LOOKBOOK */}
        <section className="nv-lookbook">
          <div className="ea-container">
            <p className="nv-eyebrow">Journal gallery</p>
            <h2 className="nv-section-title">Living with intention.</h2>

            <div className="nv-lb-grid">
              <div className="nv-lb-item">
                <EditorialImage
                  src="/media/niva-objects/vase.webp"
                  alt="Arc One Ceramic Vase"
                  className="nv-lb-img"
                  placeholderEyebrow="STUDY 01"
                  placeholderLabel="Arc Vase"
                />
              </div>
              <div className="nv-lb-item">
                <EditorialImage
                  src="/media/niva-objects/candle-holder.webp"
                  alt="Ember Ceramic Candle Holder"
                  className="nv-lb-img"
                  placeholderEyebrow="STUDY 02"
                  placeholderLabel="Ember Holder"
                />
              </div>
              <div className="nv-lb-item">
                <EditorialImage
                  src="/media/niva-objects/table-lamp.webp"
                  alt="Solis Sculptural Table Lamp"
                  className="nv-lb-img"
                  placeholderEyebrow="STUDY 03"
                  placeholderLabel="Solis Lamp"
                />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 9: SOCIAL */}
        <SocialShowcase
          sectionClass="nv-social"
          eyebrow="Home stories"
          heading="Little things worth sharing."
          subheading="Follow inside the rooms"
          handle={nivaMeta.instagramHandle}
          brandName={nivaMeta.name}
          items={nivaSocial}
        />
        {/* BRAND GROWTH CONCEPTS */}
        <BrandConceptsShowcase config={brandConcepts.niva} />
      </main>

      {/* SECTION 10: CREATIVE ARCHITECTURAL FOOTER */}
      <NivaCreativeFooter />

      <ProductDetailsModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        brandLabel={nivaMeta.name}
      />
    </div>
  );
}
