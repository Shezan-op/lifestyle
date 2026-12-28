"use client";

import React, { useState } from "react";
import { ProductItem, RoutineStepItem } from "@/types/brand";
import { EditorialImage } from "@/components/common/EditorialImage";

interface RoutineBuilderProps {
  steps: RoutineStepItem[];
  products: ProductItem[];
  onSelectProduct: (product: ProductItem) => void;
}

export function RoutineBuilder({
  steps,
  products,
  onSelectProduct,
}: RoutineBuilderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = steps[activeIndex] || steps[0];
  const linkedProducts = products.filter((p) =>
    current.productIds.includes(p.id)
  );

  return (
    <div className="ov-routine__grid">
      <div
        className="ov-routine__steps"
        role="tablist"
        aria-label="Three-step daily skincare routine"
        aria-orientation="vertical"
      >
        {steps.map((step, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={step.id}
              id={`tab-${step.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`panel-${step.id}`}
              className="ov-routine__tab"
              onClick={() => setActiveIndex(idx)}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown") {
                  e.preventDefault();
                  setActiveIndex((idx + 1) % steps.length);
                } else if (e.key === "ArrowUp") {
                  e.preventDefault();
                  setActiveIndex((idx - 1 + steps.length) % steps.length);
                }
              }}
            >
              <span className="ov-routine__tab-meta">
                <span>Step {step.stepNumber}</span>
                <span>{step.timeOfDay}</span>
              </span>
              <span className="ov-routine__tab-title">{step.stage}</span>
            </button>
          );
        })}
      </div>

      <div
        id={`panel-${current.id}`}
        role="tabpanel"
        aria-labelledby={`tab-${current.id}`}
        className="ov-routine__panel"
      >
        <EditorialImage
          src={current.image}
          alt={current.imageAlt}
          className="ov-routine__panel-img"
          placeholderEyebrow={`STEP ${current.stepNumber}`}
          placeholderLabel={current.stage}
        />
        <div>
          <p style={{ fontSize: "0.72rem", letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--accent)", marginBottom: 8 }}>
            {current.timeOfDay}
          </p>
          <h3 className="ov-routine__panel-title">{current.title}</h3>
          <p style={{ fontSize: "0.95rem", lineHeight: 1.65, opacity: 0.9 }}>
            {current.summary}
          </p>

          <div className="ov-routine__linked">
            {linkedProducts.map((product) => (
              <button
                key={product.id}
                type="button"
                className="ov-routine__pill"
                onClick={() => onSelectProduct(product)}
              >
                Inspect {product.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
