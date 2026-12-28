"use client";

import React, { useRef, useState } from "react";
import { formatINR } from "@/types/brand";
import { ovelleConfig, OvelleProduct } from "@/data/ovelle";
import { ArrowLeftIcon } from "@/components/brand/BrandMotifs";

interface SelectedProductViewProps {
  product: OvelleProduct;
  onBackToOrbit: () => void;
  onExpand: () => void;
  onSelectProduct: (product: OvelleProduct) => void;
  allProducts: OvelleProduct[];
}

export function SelectedProductView({
  product,
  onBackToOrbit,
  onExpand,
}: SelectedProductViewProps) {
  const dragStartY = useRef<number | null>(null);
  const [dragDelta, setDragDelta] = useState(0);
  const [buyNotice, setBuyNotice] = useState(false);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartY.current = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartY.current === null) return;
    const delta = dragStartY.current - e.clientY;
    if (delta > 0) setDragDelta(Math.min(delta, 110));
  };

  const handlePointerUp = () => {
    if (dragDelta > 48) {
      onExpand();
    }
    dragStartY.current = null;
    setDragDelta(0);
  };

  const handleBuyClick = () => {
    if (ovelleConfig.purchaseBaseUrl) {
      window.open(
        `${ovelleConfig.purchaseBaseUrl.replace(/\/$/, "")}/${product.id}`,
        "_blank",
        "noopener,noreferrer"
      );
    } else {
      setBuyNotice(true);
      setTimeout(() => setBuyNotice(false), 3800);
    }
  };

  const fullStars = "★".repeat(Math.round(product.rating));
  const emptyStars = "☆".repeat(Math.max(0, 5 - Math.round(product.rating)));

  return (
    <div
      className="ov-selected-view"
      style={{
        transform: dragDelta > 0 ? `translateY(-${dragDelta * 0.45}px)` : undefined,
      }}
      role="region"
      aria-label={`Selected product: ${product.name}`}
    >
      {/* Top horizontal drag-up handle */}
      <div
        className="ov-drag-handle-zone"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        role="button"
        tabIndex={0}
        aria-label="Drag up or press Enter to view full product details"
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onExpand();
          }
        }}
        onClick={onExpand}
      >
        <span className="ov-drag-bar" aria-hidden="true" />
        <span className="ov-drag-label">↑ DRAG UP TO EXPLORE</span>
      </div>

      <button
        type="button"
        className="ov-selected-back"
        onClick={onBackToOrbit}
      >
        <ArrowLeftIcon size={13} />
        <span>Back to orbit</span>
      </button>

      {/* Large centered selected product */}
      <div className="ov-selected-center">
        <div className="ov-selected-image">
          <img src={product.image} alt={product.imageAlt} />
        </div>

        <p className="ov-selected-cat">{product.category}</p>
        <h2 className="ov-selected-name">{product.name}</h2>
        <p className="ov-selected-desc">{product.description}</p>

        <p className="ov-selected-rating" aria-label={`Rated ${product.rating} out of 5 based on ${product.reviewCount} concept reviews`}>
          <span className="ov-stars" aria-hidden="true">{fullStars}{emptyStars}</span>{" "}
          <strong>{product.rating.toFixed(1)} / 5</strong>{" "}
          <span className="ov-review-count">({product.reviewCount} concept reviews)</span>
        </p>

        <p className="ov-selected-price">{formatINR(product.price)}</p>

        <div className="ov-selected-actions">
          <button type="button" className="ov-btn-buy" onClick={handleBuyClick}>
            Buy Now
          </button>
          <button type="button" className="ov-btn-details" onClick={onExpand}>
            View full product details
          </button>
        </div>

        {buyNotice && (
          <p className="ov-buy-notice" role="status">
            Portfolio demonstration — checkout is disabled for this fictional concept product.
          </p>
        )}
      </div>
    </div>
  );
}
