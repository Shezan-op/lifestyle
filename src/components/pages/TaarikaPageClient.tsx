"use client";

import React, { useState } from "react";
import {
  taarikaCollections,
  taarikaCraftStories,
  taarikaHero,
  taarikaLookbook,
  taarikaMeta,
  taarikaProducts,
  taarikaSocial,
  taarikaStory,
} from "@/data/taarika";
import { formatINR, ProductItem } from "@/types/brand";
import { TaarikaNav } from "@/components/taarika/TaarikaNav";
import { EditorialImage } from "@/components/common/EditorialImage";
import { Reveal } from "@/components/common/Reveal";
import { ProductDetailsModal } from "@/components/product/ProductDetailsModal";
import { TaarikaHeroCarousel } from "@/components/interactive/TaarikaHeroCarousel";
import { SocialShowcase } from "@/components/social/SocialShowcase";
import { TaarikaCreativeFooter } from "@/components/taarika/TaarikaCreativeFooter";
import { BrandConceptsShowcase } from "@/components/concepts/BrandConceptsShowcase";
import { brandConcepts } from "@/data/concepts";

export function TaarikaPageClient() {
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  return (
    <div data-brand="taarika">
      <TaarikaNav />

      <main id="main-content">
        {/* SECTION 2: 6-PRODUCT INTERACTIVE EDITORIAL HERO CAROUSEL */}
        <TaarikaHeroCarousel
          products={taarikaProducts}
          eyebrow={taarikaHero.eyebrow}
        />

        <div className="tl-scallop-divider" aria-hidden="true" />

        {/* SECTION 3: BRAND INTRODUCTION */}
        <section id="story" className="tl-story">
          <div className="ea-container tl-story__grid">
            <Reveal>
              <EditorialImage
                src={taarikaStory.image}
                alt={taarikaStory.imageAlt}
                className="tl-story__media"
                shape="rect"
                objectPosition="50% 20%"
                placeholderEyebrow="OUR STORY"
                placeholderLabel="Courtyard Heritage"
              />
            </Reveal>

            <Reveal delay={80}>
              <p className="tl-eyebrow">Our philosophy</p>
              <h2 className="tl-section-title">{taarikaStory.heading}</h2>
              <div className="tl-story__copy">
                {taarikaStory.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* SECTION 4: SHOP BY COLLECTION */}
        <section id="collections" className="tl-collections">
          <div className="ea-container">
            <p className="tl-eyebrow">Curated edits</p>
            <h2 className="tl-section-title">Find your kind of tradition.</h2>

            <div className="tl-collections__grid">
              {taarikaCollections.map((col, idx) => (
                <a key={col.id} href={col.targetSection} className="tl-col-item">
                  <EditorialImage
                    src={col.image}
                    alt={col.imageAlt}
                    shape={col.shape}
                    className="tl-col-item__img"
                    objectPosition={col.objectPosition || "50% 18%"}
                    placeholderEyebrow={`EDIT ${col.index}`}
                    placeholderLabel={col.title}
                  />
                  <span className="tl-col-item__index">{col.index}</span>
                  <h3 className="tl-col-item__title">{col.title}</h3>
                  <p className="tl-col-item__desc">{col.description}</p>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: SIGNATURE COLLECTION */}
        <section id="signature" className="tl-products">
          <div className="ea-container">
            <p className="tl-eyebrow">Signature silhouettes</p>
            <h2 className="tl-section-title">Made to be remembered.</h2>

            <div className="tl-product-list">
              {taarikaProducts.map((product) => (
                <article key={product.id} className="tl-product-row">
                  <EditorialImage
                    src={product.mainImage}
                    alt={product.imageAlt}
                    className="tl-product-row__img"
                    objectPosition={product.objectPosition || "50% 16%"}
                    placeholderEyebrow={product.category}
                    placeholderLabel={product.name}
                  />
                  <div className="tl-product-row__meta">
                    <h3 className="tl-product-row__name">{product.name}</h3>
                    <span className="tl-product-row__price">
                      {formatINR(product.price)}
                    </span>
                  </div>
                  <p className="tl-product-row__desc">{product.description}</p>
                  <div className="tl-product-row__footer">
                    <span className="tl-product-row__variants">
                      {product.variants.join(" · ")}
                    </span>
                    <button
                      type="button"
                      className="tl-product-row__btn"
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

        {/* SECTION 6: THE CRAFT STORY */}
        <section id="craft" className="tl-craft">
          <div className="ea-container">
            <p className="tl-eyebrow">Textiles & making</p>
            <h2 className="tl-section-title">Every thread carries a story.</h2>

            <div className="tl-craft__grid">
              {taarikaCraftStories.map((item) => (
                <div key={item.id} className="tl-craft__item">
                  <EditorialImage
                    src={item.image}
                    alt={item.imageAlt}
                    className="tl-craft__img"
                    shape="circle"
                    placeholderEyebrow={`CRAFT ${item.index}`}
                    placeholderLabel={item.title}
                  />
                  <p className="tl-col-item__index">{item.index}</p>
                  <h3 className="tl-craft__title">{item.title}</h3>
                  <p style={{ color: "var(--ink-soft)", fontSize: "0.94rem" }}>
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 7: LOOKBOOK */}
        <section className="tl-lookbook">
          <div className="ea-container">
            <p className="tl-eyebrow">Campaign lookbook</p>
            <h2 className="tl-section-title">Worn your way.</h2>

            <div className="tl-lookbook__grid">
              <figure style={{ margin: 0 }}>
                <EditorialImage
                  src={taarikaLookbook[0].image}
                  alt={taarikaLookbook[0].alt}
                  className="tl-lookbook__wide"
                  placeholderEyebrow="LOOKBOOK 01"
                  placeholderLabel={taarikaLookbook[0].caption}
                />
                <figcaption className="tl-lookbook__cap">
                  {taarikaLookbook[0].caption}
                </figcaption>
              </figure>
              <figure style={{ margin: 0 }}>
                <EditorialImage
                  src={taarikaLookbook[1].image}
                  alt={taarikaLookbook[1].alt}
                  className="tl-lookbook__portrait"
                  objectPosition="50% 16%"
                  placeholderEyebrow="LOOKBOOK 02"
                  placeholderLabel={taarikaLookbook[1].caption}
                />
                <figcaption className="tl-lookbook__cap">
                  {taarikaLookbook[1].caption}
                </figcaption>
              </figure>
              <figure style={{ margin: 0 }}>
                <EditorialImage
                  src={taarikaLookbook[2].image}
                  alt={taarikaLookbook[2].alt}
                  className="tl-lookbook__portrait tl-lookbook__portrait--offset"
                  objectPosition="50% 18%"
                  placeholderEyebrow="LOOKBOOK 03"
                  placeholderLabel={taarikaLookbook[2].caption}
                />
                <figcaption className="tl-lookbook__cap">
                  {taarikaLookbook[2].caption}
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* SECTION 8: SOCIAL SHOWCASE */}
        <SocialShowcase
          sectionClass="tl-social"
          eyebrow="Journal & Social"
          heading="Style doesn't end at the scroll."
          subheading="Follow the world of Taarika"
          handle={taarikaMeta.instagramHandle}
          brandName={taarikaMeta.name}
          items={taarikaSocial}
        />
        {/* BRAND GROWTH CONCEPTS */}
        <BrandConceptsShowcase config={brandConcepts.taarika} />
      </main>

      {/* SECTION 9: CREATIVE HERITAGE FOOTER */}
      <TaarikaCreativeFooter />

      <ProductDetailsModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        brandLabel={taarikaMeta.name}
      />
    </div>
  );
}
