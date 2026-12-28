"use client";

import React, { useEffect, useRef } from "react";
import { formatINR } from "@/types/brand";
import { OvelleProduct } from "@/data/ovelle";
import { ArrowLeftIcon } from "@/components/brand/BrandMotifs";

interface ExpandedProductDetailsProps {
  product: OvelleProduct;
  allProducts: OvelleProduct[];
  onClose: () => void;
  onSelectRelated: (product: OvelleProduct) => void;
}

export function ExpandedProductDetails({
  product,
  allProducts,
  onClose,
  onSelectRelated,
}: ExpandedProductDetailsProps) {
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    sheetRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  const related = allProducts.filter((p) => product.relatedIds.includes(p.id));

  return (
    <div
      ref={sheetRef}
      className="ov-expanded-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`${product.name} full product details`}
      tabIndex={-1}
    >
      <div className="ov-expanded-topbar">
        <button type="button" className="ov-expanded-close" onClick={onClose}>
          <ArrowLeftIcon size={14} />
          <span>Collapse details</span>
        </button>
        <span className="ov-expanded-tag">OVELLE · {product.category}</span>
      </div>

      <div className="ea-container ov-expanded-body">
        {/* 01. PRODUCT OVERVIEW */}
        <section className="ov-exp-overview">
          <div className="ov-exp-hero-img">
            <img src={product.image} alt={product.imageAlt} />
          </div>
          <div>
            <p className="ov-eyebrow">{product.category}</p>
            <h2 className="ov-section-title">{product.name}</h2>
            <p style={{ fontSize: "1.06rem", color: "var(--ink-soft)", marginBottom: 16 }}>
              {product.description}
            </p>
            <p className="ov-selected-rating" style={{ justifyContent: "flex-start", marginBottom: 12 }}>
              <span className="ov-stars">{"★".repeat(Math.round(product.rating))}</span>{" "}
              <strong>{product.rating.toFixed(1)} / 5</strong>{" "}
              <span className="ov-review-count">({product.reviewCount} concept reviews)</span>
            </p>
            <p style={{ fontFamily: "var(--font-display)", fontSize: "2rem", color: "var(--primary)", marginBottom: 24 }}>
              {formatINR(product.price)}
            </p>
            <p style={{ fontSize: "0.84rem", padding: "12px 16px", background: "var(--surface)", borderLeft: "3px solid var(--primary)", color: "var(--ink-soft)" }}>
              Fictional demonstration product created for The Everyday Atlas portfolio. No clinical or medical claims are made.
            </p>
          </div>
        </section>

        {/* 02. KEY DETAILS */}
        <section className="ov-exp-section">
          <p className="ov-eyebrow">02 · Key details</p>
          <div className="ov-exp-facts">
            <div>
              <span>Texture</span>
              <strong>{product.texture}</strong>
            </div>
            <div>
              <span>Routine step</span>
              <strong>{product.routineStep}</strong>
            </div>
            <div>
              <span>Category</span>
              <strong>{product.category}</strong>
            </div>
          </div>
        </section>

        {/* 03. HOW TO USE */}
        <section className="ov-exp-section">
          <p className="ov-eyebrow">03 · How to use</p>
          <ol className="ov-exp-steps">
            {product.howToUse.map((step, i) => (
              <li key={step}>
                <span className="ov-exp-step-num">0{i + 1}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* 04. INGREDIENT SPOTLIGHT */}
        <section className="ov-exp-section">
          <p className="ov-eyebrow">04 · Ingredient highlights</p>
          <div className="ov-exp-ing-list">
            {product.ingredients.map((ing) => (
              <span key={ing} className="ov-exp-ing-pill">{ing}</span>
            ))}
          </div>
        </section>

        {/* 05. PRODUCT GALLERY */}
        <section className="ov-exp-section">
          <p className="ov-eyebrow">05 · Gallery</p>
          <div className="ov-exp-gallery">
            {product.gallery.map((src, i) => (
              <div key={`${src}-${i}`} className="ov-exp-gallery-item">
                <img src={src} alt={`${product.name} view ${i + 1}`} />
              </div>
            ))}
          </div>
        </section>

        {/* 06. ILLUSTRATIVE REVIEWS */}
        <section className="ov-exp-section">
          <p className="ov-eyebrow">06 · Illustrative sample reviews (fictional portfolio content)</p>
          <div className="ov-exp-reviews">
            {product.sampleReviews.map((rev) => (
              <article key={rev.id} className="ov-exp-review">
                <span className="ov-stars">{"★".repeat(rev.rating)}</span>
                <p>&ldquo;{rev.text}&rdquo;</p>
                <strong>{rev.author} · {rev.productName}</strong>
              </article>
            ))}
          </div>
        </section>

        {/* 07. RELATED ESSENTIALS */}
        {related.length > 0 && (
          <section className="ov-exp-section">
            <p className="ov-eyebrow">07 · Related essentials</p>
            <div className="ov-exp-related">
              {related.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="ov-exp-related-btn"
                  onClick={() => onSelectRelated(item)}
                >
                  <img src={item.image} alt={item.imageAlt} />
                  <span>{item.name}</span>
                  <small>{formatINR(item.price)}</small>
                </button>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
