"use client";

import React, { useEffect, useState } from "react";
import { formatINR, ProductItem } from "@/types/brand";
import { AccessibleModal } from "@/components/common/AccessibleModal";
import { EditorialImage } from "@/components/common/EditorialImage";

interface ProductDetailsModalProps {
  product: ProductItem | null;
  onClose: () => void;
  brandLabel: string;
}

export function ProductDetailsModal({
  product,
  onClose,
  brandLabel,
}: ProductDetailsModalProps) {
  const [selectedVariant, setSelectedVariant] = useState(0);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    setSelectedVariant(0);
    setActiveImage(0);
  }, [product?.id]);

  if (!product) return null;

  const images = [product.mainImage, ...product.galleryImages];

  return (
    <AccessibleModal
      isOpen={Boolean(product)}
      onClose={onClose}
      title={`${product.name} details`}
    >
      <div className="ea-modal__product-grid">
        <div className="ea-modal__media">
          <EditorialImage
            src={images[activeImage] || product.mainImage}
            alt={product.imageAlt}
            className="ea-modal__main-shot"
            objectPosition={product.objectPosition || "50% 50%"}
            placeholderEyebrow={brandLabel}
            placeholderLabel={product.name}
          />
          {images.length > 1 && (
            <div className="ea-modal__thumbs" aria-label="Product gallery">
              {images.map((src, idx) => (
                <button
                  key={`${src}-${idx}`}
                  type="button"
                  className={`ea-modal__thumb ${idx === activeImage ? "is-active" : ""}`}
                  onClick={() => setActiveImage(idx)}
                  aria-label={`View image ${idx + 1} of ${product.name}`}
                >
                  <img src={src} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="ea-modal__body">
          <span className="ea-modal__eyebrow">
            {brandLabel} · {product.category}
          </span>
          <h3 className="ea-modal__title">{product.name}</h3>
          <p className="ea-modal__price">{formatINR(product.price)}</p>
          <p className="ea-modal__desc">{product.description}</p>

          <div>
            <p className="ea-modal__section-label">Available concept options</p>
            <div className="ea-modal__variants">
              {product.variants.map((variant, idx) => (
                <button
                  key={variant}
                  type="button"
                  className={`ea-variant-chip ${idx === selectedVariant ? "is-selected" : ""}`}
                  onClick={() => setSelectedVariant(idx)}
                  aria-pressed={idx === selectedVariant}
                >
                  {variant}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="ea-modal__section-label">Material / Composition</p>
            <p className="ea-modal__desc">{product.material}</p>
          </div>

          {product.notes && product.notes.length > 0 && (
            <ul className="ea-modal__notes">
              {product.notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          )}

          <p className="ea-modal__disclaimer">
            Fictional concept product created for The Everyday Atlas portfolio. No checkout or purchasing is active on this showcase.
          </p>
        </div>
      </div>
    </AccessibleModal>
  );
}
