"use client";

import React from "react";
import { OvelleProduct } from "@/data/ovelle";

interface OrbitProductProps {
  product: OvelleProduct;
  style: React.CSSProperties;
  isSelected: boolean;
  isDimmed: boolean;
  isWrapping: boolean;
  onSelect: (product: OvelleProduct) => void;
}

export function OrbitProduct({
  product,
  style,
  isSelected,
  isDimmed,
  isWrapping,
  onSelect,
}: OrbitProductProps) {
  return (
    <button
      type="button"
      className={`ov-orbit-item ${isSelected ? "is-selected" : ""} ${isDimmed ? "is-dimmed" : ""} ${isWrapping ? "is-wrapping" : ""}`}
      style={style}
      onClick={() => onSelect(product)}
      aria-label={`Select ${product.name} — ₹${product.price}`}
    >
      <div className="ov-orbit-item__frame">
        <img src={product.image} alt={product.imageAlt} />
      </div>
      <span className="ov-orbit-item__caption">{product.name}</span>
    </button>
  );
}
