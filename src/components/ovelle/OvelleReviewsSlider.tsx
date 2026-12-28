"use client";

import React, { useState } from "react";
import { OvelleReview } from "@/data/ovelle";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/brand/BrandMotifs";

interface OvelleReviewsSliderProps {
  reviews: OvelleReview[];
}

export function OvelleReviewsSlider({ reviews }: OvelleReviewsSliderProps) {
  const [active, setActive] = useState(0);
  const count = reviews.length;

  const prevIdx = (active - 1 + count) % count;
  const nextIdx = (active + 1) % count;

  return (
    <div className="ov-reviews-slider">
      <div className="ov-reviews-track">
        <article className="ov-review-card is-side" aria-hidden="true">
          <span className="ov-stars">{"★".repeat(reviews[prevIdx].rating)}</span>
          <p>&ldquo;{reviews[prevIdx].text}&rdquo;</p>
          <small>{reviews[prevIdx].author} · {reviews[prevIdx].productName}</small>
        </article>

        <article className="ov-review-card is-primary" aria-live="polite">
          <span className="ov-review-badge">Concept review · Illustrative content</span>
          <span className="ov-stars" aria-label={`${reviews[active].rating} out of 5 stars`}>
            {"★".repeat(reviews[active].rating)}
          </span>
          <p className="ov-review-quote">&ldquo;{reviews[active].text}&rdquo;</p>
          <p className="ov-review-author">
            <strong>{reviews[active].author}</strong> · {reviews[active].productName}
          </p>
        </article>

        <article className="ov-review-card is-side" aria-hidden="true">
          <span className="ov-stars">{"★".repeat(reviews[nextIdx].rating)}</span>
          <p>&ldquo;{reviews[nextIdx].text}&rdquo;</p>
          <small>{reviews[nextIdx].author} · {reviews[nextIdx].productName}</small>
        </article>
      </div>

      <div className="ov-reviews-controls">
        <button
          type="button"
          className="ov-arc-ctrl-btn"
          onClick={() => setActive((a) => (a - 1 + count) % count)}
          aria-label="Previous review"
        >
          <ArrowLeftIcon size={14} />
        </button>
        <span style={{ fontSize: "0.78rem", letterSpacing: "0.14em", color: "var(--muted)" }}>
          0{active + 1} / 0{count}
        </span>
        <button
          type="button"
          className="ov-arc-ctrl-btn"
          onClick={() => setActive((a) => (a + 1) % count)}
          aria-label="Next review"
        >
          <ArrowRightIcon size={14} />
        </button>
      </div>
    </div>
  );
}
