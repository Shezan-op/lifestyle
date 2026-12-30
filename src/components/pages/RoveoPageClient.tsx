"use client";

import React, { useState } from "react";
import {
  roveoCollections,
  roveoDesignPhilosophy,
  roveoHero,
  roveoMeta,
  roveoProducts,
  roveoScenes,
  roveoSocial,
  roveoStatement,
} from "@/data/roveo";
import { formatINR, ProductItem } from "@/types/brand";
import { RoveoNav } from "@/components/roveo/RoveoNav";
import { EditorialImage } from "@/components/common/EditorialImage";
import { Reveal } from "@/components/common/Reveal";
import { ProductDetailsModal } from "@/components/product/ProductDetailsModal";
import { SocialShowcase } from "@/components/social/SocialShowcase";
import { RoveoCreativeFooter } from "@/components/roveo/RoveoCreativeFooter";
import { BrandConceptsShowcase } from "@/components/concepts/BrandConceptsShowcase";
import { brandConcepts } from "@/data/concepts";

export function RoveoPageClient() {
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  return (
    <div data-brand="roveo">
      <RoveoNav />

      <main id="main-content">
        {/* SECTION 2: HERO */}
        <section className="rv-hero">
          <div className="rv-hero__track-circle" aria-hidden="true" />
          <div className="ea-container rv-hero__grid">
            <Reveal>
              <span className="rv-eyebrow">{roveoHero.eyebrow}</span>
              <h1 className="rv-hero__title">
                {roveoHero.headline[0]}
                <br />
                {roveoHero.headline[1]}
              </h1>
              <p className="rv-hero__subcopy">{roveoHero.subcopy}</p>
              <div className="rv-hero__actions">
                <a href={roveoHero.primaryCta.href} className="rv-btn">
                  {roveoHero.primaryCta.label}
                </a>
                <a href={roveoHero.secondaryCta.href} className="rv-btn-outline">
                  {roveoHero.secondaryCta.label}
                </a>
              </div>
            </Reveal>

            <div className="rv-hero__shoe-wrap">
              <EditorialImage
                src={roveoHero.image}
                alt={roveoHero.imageAlt}
                className="rv-hero__shoe"
                priority
                placeholderEyebrow="ROVEO · DROP 04"
                placeholderLabel="Find your pace."
              />
              <div className="rv-hero__accent-bar" aria-hidden="true" />
            </div>
          </div>
        </section>

        {/* SECTION 3: BRAND STATEMENT */}
        <section id="statement" className="rv-statement">
          <div className="ea-container rv-statement__grid">
            <div>
              <h2 className="rv-section-title" style={{ marginBottom: 24 }}>
                {roveoStatement.heading}
              </h2>
              {roveoStatement.paragraphs.map((p) => (
                <p key={p} style={{ color: "rgba(240, 238, 231, 0.8)", maxWidth: "46ch", marginBottom: 14 }}>
                  {p}
                </p>
              ))}
            </div>
            <div className="rv-mantra">
              {roveoStatement.mantra.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4: EXPLORE FOOTWEAR */}
        <section id="collections" className="rv-collections">
          <div className="ea-container">
            <span className="rv-eyebrow">Categories</span>
            <h2 className="rv-section-title">Explore Footwear.</h2>

            <div className="rv-col-grid">
              {roveoCollections.map((col) => (
                <a key={col.id} href={col.targetSection} className="rv-col-card">
                  <EditorialImage
                    src={col.image}
                    alt={col.imageAlt}
                    shape={col.shape}
                    className="rv-col-card__img"
                    placeholderEyebrow={`CAT ${col.index}`}
                    placeholderLabel={col.title}
                  />
                  <h3 className="rv-col-card__title">
                    {col.index}. {col.title}
                  </h3>
                  <p style={{ fontSize: "0.9rem", color: "var(--ink-soft)" }}>
                    {col.description}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: FEATURED PRODUCTS */}
        <section id="products" className="rv-products">
          <div className="ea-container">
            <span className="rv-eyebrow">Motion Series</span>
            <h2 className="rv-section-title">Featured Drops.</h2>

            <div className="rv-product-grid">
              {roveoProducts.map((product) => (
                <article key={product.id} className="rv-product-card">
                  <EditorialImage
                    src={product.mainImage}
                    alt={product.imageAlt}
                    className="rv-product-card__img"
                    placeholderEyebrow={product.badge || product.category}
                    placeholderLabel={product.name}
                  />
                  <div className="rv-product-card__top">
                    <h3 className="rv-product-card__name">{product.name}</h3>
                    <span className="rv-product-card__price">
                      {formatINR(product.price)}
                    </span>
                  </div>
                  <p style={{ fontSize: "0.92rem", color: "var(--ink-soft)" }}>
                    {product.description}
                  </p>
                  <div className="rv-product-card__actions">
                    <span style={{ fontSize: "0.74rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--muted)" }}>
                      {product.variants.join(" / ")}
                    </span>
                    <button
                      type="button"
                      className="rv-product-card__btn"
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

        {/* SECTION 6: DESIGN PHILOSOPHY */}
        <section className="rv-details">
          <div className="ea-container">
            <span className="rv-eyebrow">Craft & structure</span>
            <h2 className="rv-section-title">Details make the difference.</h2>

            <div className="rv-details__grid">
              {roveoDesignPhilosophy.map((item) => (
                <div key={item.id}>
                  <EditorialImage
                    src={item.image}
                    alt={item.imageAlt}
                    className="rv-detail__img"
                    shape={item.index === "02" ? "circle" : "slant"}
                    placeholderEyebrow={`DETAIL ${item.index}`}
                    placeholderLabel={item.title}
                  />
                  <h3 className="rv-detail__title">
                    {item.index}. {item.title}
                  </h3>
                  <p style={{ fontSize: "0.92rem", color: "var(--ink-soft)" }}>
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 7: CHOOSE YOUR MOVEMENT */}
        <section className="rv-scenes">
          <div className="ea-container">
            <span className="rv-eyebrow">Built for motion</span>
            <h2 className="rv-section-title">Different days. Different moves.</h2>

            {roveoScenes.map((scene) => (
              <div key={scene.id} className="rv-scene-row">
                <EditorialImage
                  src={scene.image}
                  alt={scene.alt}
                  className="rv-scene-row__img"
                  placeholderEyebrow={`SCENE ${scene.index}`}
                  placeholderLabel={scene.title}
                />
                <div>
                  <p style={{ fontSize: "0.72rem", letterSpacing: "0.18em", color: "var(--accent)", marginBottom: 8 }}>
                    SCENE {scene.index}
                  </p>
                  <h3 className="rv-scene-row__title">{scene.title}</h3>
                  <p style={{ color: "rgba(240, 238, 231, 0.72)" }}>
                    {scene.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 8: CAMPAIGN LOOKBOOK */}
        <section id="lookbook" className="rv-lookbook">
          <div className="ea-container">
            <span className="rv-eyebrow">The Roveo Edit</span>
            <h2 className="rv-section-title">Move differently.</h2>

            <div className="rv-lb-grid">
              <EditorialImage
                src="/media/roveo/retro-running-sneakers.webp"
                alt="Roveo retro running sneakers campaign view"
                className="rv-lb-main"
                placeholderEyebrow="LOOKBOOK 01"
                placeholderLabel="Retro Runner"
              />
              <EditorialImage
                src="/media/roveo/casual=sneakers-green.webp"
                alt="Roveo green casual sneakers"
                className="rv-lb-side"
                placeholderEyebrow="LOOKBOOK 02"
                placeholderLabel="Drift Green"
              />
            </div>
          </div>
        </section>

        {/* SECTION 9: SOCIAL */}
        <SocialShowcase
          sectionClass="rv-social"
          eyebrow="Motion feed"
          heading="Catch the Roveo movement."
          subheading="Drop previews & daily rotations"
          handle={roveoMeta.instagramHandle}
          brandName={roveoMeta.name}
          items={roveoSocial}
        />
        {/* BRAND GROWTH CONCEPTS */}
        <BrandConceptsShowcase config={brandConcepts.roveo} />
      </main>

      {/* SECTION 10: CREATIVE TRACK FOOTER */}
      <RoveoCreativeFooter />

      <ProductDetailsModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        brandLabel={roveoMeta.name}
      />
    </div>
  );
}
