"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { formatINR, ProductItem } from "@/types/brand";
import { buildTaarikaWhatsAppUrl } from "@/data/taarika";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/brand/BrandMotifs";

interface TaarikaHeroCarouselProps {
  products: ProductItem[];
  eyebrow: string;
}

const AUTO_INTERVAL_MS = 3000;
const IDLE_RESUME_MS = 8500;

export function TaarikaHeroCarousel({
  products,
  eyebrow,
}: TaarikaHeroCarouselProps) {
  const count = products.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isShowcaseMode, setIsShowcaseMode] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activeProduct = products[activeIndex] || products[0];

  // Respect prefers-reduced-motion
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Preload all carousel product images so transitions never flash or stall
  useEffect(() => {
    if (typeof window === "undefined") return;
    products.forEach((p) => {
      const img = new window.Image();
      img.src = p.mainImage;
    });
  }, [products]);

  // Reset selected colour variant whenever active product changes
  useEffect(() => {
    setSelectedVariantIdx(0);
  }, [activeIndex]);

  const scheduleResume = useCallback(() => {
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    idleTimerRef.current = setTimeout(() => {
      if (!isShowcaseMode) setIsPaused(false);
    }, IDLE_RESUME_MS);
  }, [isShowcaseMode]);

  const pauseTemporarily = useCallback(() => {
    setIsPaused(true);
    scheduleResume();
  }, [scheduleResume]);

  // Clean up timer on unmount
  useEffect(() => {
    return () => {
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    };
  }, []);

  // Continuous 3-second auto-rotation when overview is active & unpaused
  useEffect(() => {
    if (reducedMotion || isPaused || isShowcaseMode || count < 2) return;
    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, AUTO_INTERVAL_MS);
    return () => clearInterval(id);
  }, [reducedMotion, isPaused, isShowcaseMode, count]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % count);
    pauseTemporarily();
  }, [count, pauseTemporarily]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + count) % count);
    pauseTemporarily();
  }, [count, pauseTemporarily]);

  const handleSlideClick = (idx: number) => {
    setActiveIndex(idx);
    setIsShowcaseMode(true);
    setIsPaused(true);
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
  };

  const handleExitShowcase = () => {
    setIsShowcaseMode(false);
    setIsPaused(false);
  };

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    } else if (e.key === "Escape" && isShowcaseMode) {
      e.preventDefault();
      handleExitShowcase();
    }
  };

  // Compute circular signed slot offset for depth positioning
  const getRelativeOffset = (index: number) => {
    let diff = (index - activeIndex + count) % count;
    if (diff > Math.floor(count / 2)) diff -= count;
    return diff;
  };

  const whatsappUrl = useMemo(
    () => buildTaarikaWhatsAppUrl(activeProduct),
    [activeProduct]
  );

  const formattedNum = `${String(activeIndex + 1).padStart(2, "0")} / ${String(count).padStart(2, "0")}`;

  return (
    <section
      className={`tl-carousel-hero ${isShowcaseMode ? "is-showcase" : ""}`}
      aria-label="Taarika Loom featured ethnic wear carousel"
      onKeyDown={handleKeyDown}
    >
      {/* Decorative antique gold textile stitch arc */}
      <svg
        className="tl-carousel-hero__stitch"
        viewBox="0 0 1440 200"
        fill="none"
        aria-hidden="true"
        preserveAspectRatio="none"
      >
        <path
          d="M-30 140 C 310 10, 620 210, 960 72 C 1180 -18, 1340 120, 1480 56"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeDasharray="6 6"
        />
      </svg>

      <div className="ea-container-wide tl-carousel-hero__inner">
        {/* Top campaign bar */}
        <div className="tl-carousel-topbar">
          <div className="tl-carousel-topbar__lead">
            <span className="tl-eyebrow" style={{ marginBottom: 0 }}>
              {eyebrow}
            </span>
            <h1 className="tl-carousel-headline">
              Rooted in tradition. Made for today.
            </h1>
          </div>

          <div className="tl-carousel-topbar__meta">
            <span className="tl-carousel-counter" aria-live="polite">
              {formattedNum}
            </span>
            <button
              type="button"
              className="tl-carousel-icon-btn"
              onClick={() => {
                if (isShowcaseMode) {
                  handleExitShowcase();
                } else {
                  setIsPaused((p) => !p);
                }
              }}
              aria-label={
                isShowcaseMode
                  ? "Return to full carousel"
                  : isPaused
                    ? "Resume automatic rotation"
                    : "Pause automatic rotation"
              }
            >
              {isShowcaseMode ? "Overview" : isPaused ? "Play" : "Pause"}
            </button>
          </div>
        </div>

        {/* DESKTOP / TABLET INTERACTIVE STAGE */}
        <div className="tl-carousel-layout">
          <div
            className="tl-carousel-stage"
            role="region"
            aria-roledescription="carousel"
            aria-label="Six-look editorial showcase"
          >
            {products.map((product, idx) => {
              const offset = getRelativeOffset(idx);
              const slotName =
                offset === 0
                  ? "center"
                  : offset === -1
                    ? "inner-left"
                    : offset === 1
                      ? "inner-right"
                      : offset === -2
                        ? "outer-left"
                        : offset === 2
                          ? "outer-right"
                          : "back";

              const isActive = offset === 0;

              return (
                <button
                  key={product.id}
                  type="button"
                  className={`tl-slide tl-slide--${slotName} ${isActive ? "is-active" : ""}`}
                  onClick={() => handleSlideClick(idx)}
                  aria-label={`Inspect ${product.name}, look ${idx + 1} of ${count}`}
                  aria-current={isActive ? "true" : undefined}
                >
                  <div className="tl-slide__frame">
                    <img
                      src={product.mainImage}
                      alt={product.imageAlt}
                      style={{ objectPosition: product.objectPosition || "50% 12%" }}
                    />
                    <div className="tl-slide__tint" />
                    {isActive && (
                      <div className="tl-slide__label">
                        <span className="tl-slide__cat">{product.category}</span>
                        <span className="tl-slide__name">{product.name}</span>
                        <span className="tl-slide__hint">
                          {isShowcaseMode ? "Selected look" : "Click to inspect"}
                        </span>
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* RIGHT PRODUCT INFORMATION PANEL (expands smoothly in showcase mode) */}
          <aside
            className="tl-info-panel"
            aria-label="Selected product details"
            aria-hidden={!isShowcaseMode}
          >
            <div className="tl-info-panel__inner">
              <div className="tl-info-panel__top">
                <span className="tl-info-panel__num">{formattedNum}</span>
                <span className="tl-info-panel__cat">{activeProduct.category}</span>
              </div>

              <h2 className="tl-info-panel__title">{activeProduct.name}</h2>
              <p className="tl-info-panel__desc">{activeProduct.description}</p>
              <p className="tl-info-panel__price">{formatINR(activeProduct.price)}</p>

              <div className="tl-info-panel__group">
                <span className="tl-info-panel__label">Available tones</span>
                <div className="tl-info-panel__chips">
                  {activeProduct.variants.map((variant, vIdx) => (
                    <button
                      key={variant}
                      type="button"
                      className={`tl-info-chip ${vIdx === selectedVariantIdx ? "is-selected" : ""}`}
                      onClick={() => setSelectedVariantIdx(vIdx)}
                      aria-pressed={vIdx === selectedVariantIdx}
                    >
                      {variant}
                    </button>
                  ))}
                </div>
              </div>

              <div className="tl-info-panel__group">
                <span className="tl-info-panel__label">Fabric & finish</span>
                <p className="tl-info-panel__fabric">{activeProduct.material}</p>
              </div>

              <div className="tl-info-panel__actions">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tl-btn tl-btn--whatsapp"
                >
                  Enquire on WhatsApp
                  <ArrowRightIcon size={14} />
                </a>
                <button
                  type="button"
                  className="tl-btn-link"
                  onClick={goNext}
                >
                  Explore next look
                </button>
              </div>

              <div className="tl-info-panel__nav">
                <button
                  type="button"
                  className="tl-carousel-arrow"
                  onClick={goPrev}
                  aria-label="Previous look"
                >
                  <ArrowLeftIcon size={15} />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  className="tl-carousel-arrow"
                  onClick={goNext}
                  aria-label="Next look"
                >
                  <span>Next</span>
                  <ArrowRightIcon size={15} />
                </button>
              </div>
            </div>
          </aside>
        </div>

        {/* MOBILE DEDICATED PREVIEW & THUMBNAIL STRIP */}
        <div className="tl-mobile-info">
          <div className="tl-info-panel__top">
            <span className="tl-info-panel__num">{formattedNum}</span>
            <span className="tl-info-panel__cat">{activeProduct.category}</span>
          </div>
          <h2 className="tl-mobile-info__title">{activeProduct.name}</h2>
          <p className="tl-mobile-info__price">{formatINR(activeProduct.price)}</p>
          <p className="tl-mobile-info__desc">{activeProduct.description}</p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="tl-btn"
            style={{ width: "100%", marginTop: 14 }}
          >
            Enquire on WhatsApp
          </a>
        </div>

        {/* Controls & Progress Strip */}
        <div className="tl-carousel-controls">
          <button
            type="button"
            className="tl-carousel-arrow"
            onClick={goPrev}
            aria-label="Previous product"
          >
            <ArrowLeftIcon size={15} />
          </button>

          <div className="tl-carousel-dots" role="tablist" aria-label="Select look">
            {products.map((product, idx) => (
              <button
                key={product.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`Show ${product.name}`}
                className={`tl-carousel-dot ${idx === activeIndex ? "is-active" : ""}`}
                onClick={() => handleSlideClick(idx)}
              >
                <img
                  src={product.mainImage}
                  alt=""
                  className="tl-carousel-dot__thumb"
                  style={{ objectPosition: "50% 14%" }}
                />
                <span className="tl-carousel-dot__bar" />
              </button>
            ))}
          </div>

          <button
            type="button"
            className="tl-carousel-arrow"
            onClick={goNext}
            aria-label="Next product"
          >
            <ArrowRightIcon size={15} />
          </button>
        </div>

        {!isShowcaseMode && (
          <p className="tl-carousel-caption">
            Click any silhouette to open the editorial look panel · Or explore{" "}
            <a href="#signature" className="tl-inline-anchor">
              all six pieces below
            </a>
          </p>
        )}
      </div>
    </section>
  );
}
