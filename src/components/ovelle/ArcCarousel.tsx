"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { OvelleProduct } from "@/data/ovelle";
import { OrbitProduct } from "./OrbitProduct";
import { SelectedProductView } from "./SelectedProductView";
import { ExpandedProductDetails } from "./ExpandedProductDetails";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/brand/BrandMotifs";

interface ArcCarouselProps {
  products: OvelleProduct[];
}

const ORBIT_INTERVAL_MS = 3000;

export function ArcCarousel({ products }: ArcCarouselProps) {
  const count = products.length;
  const [orbitStep, setOrbitStep] = useState(0);
  const prevStepRef = useRef(0);
  const [selectedProduct, setSelectedProduct] = useState<OvelleProduct | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [viewportWidth, setViewportWidth] = useState(1280);

  // Track viewport width for responsive elliptical arc geometry
  useEffect(() => {
    const update = () => setViewportWidth(window.innerWidth);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // Respect prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Preload all 8 product images
  useEffect(() => {
    products.forEach((p) => {
      const img = new window.Image();
      img.src = p.image;
    });
  }, [products]);

  // Remember previous orbit step so only the wrapping edge item hides during teleport
  useEffect(() => {
    prevStepRef.current = orbitStep;
  }, [orbitStep]);

  // Auto-orbit clockwise every 3 seconds (left -> top-left -> apex -> top-right -> right)
  useEffect(() => {
    if (reducedMotion || isPaused || selectedProduct || count < 2) return;
    const id = setInterval(() => {
      setOrbitStep((prev) => (prev + 1) % count);
    }, ORBIT_INTERVAL_MS);
    return () => clearInterval(id);
  }, [reducedMotion, isPaused, selectedProduct, count]);

  const handleNext = useCallback(() => {
    setOrbitStep((prev) => (prev + 1) % count);
    setIsPaused(true);
  }, [count]);

  const handlePrev = useCallback(() => {
    setOrbitStep((prev) => (prev - 1 + count) % count);
    setIsPaused(true);
  }, [count]);

  const handleSelectProduct = (product: OvelleProduct) => {
    setSelectedProduct(product);
    setIsPaused(true);
    setIsExpanded(false);
  };

  const handleBackToOrbit = () => {
    setIsExpanded(false);
    setSelectedProduct(null);
    setIsPaused(false);
  };

  // Responsive ellipse radii & item sizing — bottles span boldly across the green canvas
  const isMobile = viewportWidth < 768;
  const isTablet = viewportWidth >= 768 && viewportWidth < 1100;
  const radiusX = isMobile ? 168 : isTablet ? 350 : Math.min(640, viewportWidth * 0.44);
  const radiusY = isMobile ? 130 : isTablet ? 195 : 228;

  // Compute position along upper 180-degree semicircular arc (left 176° -> right 4°)
  // Uses clockwise stepping (productIdx + orbitStep) so bottles flow cleanly left -> top -> right
  const getOrbitMeta = (productIdx: number): { style: React.CSSProperties; isWrapping: boolean } => {
    const prevSlot = (productIdx + prevStepRef.current) % count;
    const slot = (productIdx + orbitStep) % count;
    const isWrapping = Math.abs(slot - prevSlot) > 1;

    const fraction = count > 1 ? slot / (count - 1) : 0.5;
    const angleDeg = 176 - fraction * 172;
    const angleRad = (angleDeg * Math.PI) / 180;

    const x = Math.cos(angleRad) * radiusX;
    const y = -Math.sin(angleRad) * radiusY;

    // Gentle positional tilt (never upside down!)
    const tiltDeg = (fraction - 0.5) * 14;
    const depth = Math.sin(angleRad);
    const scale = selectedProduct ? 0.72 : 0.94 + depth * 0.1;

    return {
      isWrapping,
      style: {
        transform: `translate(-50%, -50%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${tiltDeg.toFixed(1)}deg) scale(${scale.toFixed(2)})`,
        zIndex: Math.round(10 + depth * 10),
      },
    };
  };

  return (
    <section
      id="arc-hero"
      className={`ov-arc-hero ${selectedProduct ? "has-selection" : ""}`}
      aria-label="Ovelle Skin eight-product arc showcase"
    >
      {/* Subtle botanical background rings */}
      <div className="ov-arc-ring ov-arc-ring--outer" aria-hidden="true" />
      <div className="ov-arc-ring ov-arc-ring--inner" aria-hidden="true" />

      <div className="ea-container-wide ov-arc-wrapper">
        {/* Top Orbit Stage (desktop + tablet — hidden when focused product view is open) */}
        <div
          className={`ov-arc-stage ${isMobile || selectedProduct ? "is-mobile-hidden" : ""}`}
          role="region"
          aria-roledescription="carousel"
          aria-label="Eight skincare essentials along a semicircular arc"
        >
          {products.map((product, idx) => {
            const { style, isWrapping } = getOrbitMeta(idx);
            return (
              <OrbitProduct
                key={product.id}
                product={product}
                style={style}
                isWrapping={isWrapping}
                isSelected={selectedProduct?.id === product.id}
                isDimmed={Boolean(selectedProduct && selectedProduct.id !== product.id)}
                onSelect={handleSelectProduct}
              />
            );
          })}

          {/* Open Center Editorial Content */}
          {!selectedProduct && (
            <div className="ov-arc-center-copy">
              <p className="ov-arc-eyebrow">THE OVELLE ESSENTIALS</p>
              <h1 className="ov-arc-title">
                Your daily ritual,
                <br />
                reimagined.
              </h1>
              <p className="ov-arc-desc">
                Thoughtfully presented skincare essentials for a simpler, more
                considered routine.
              </p>
              <div className="ov-arc-actions">
                <a href="#philosophy" className="ov-btn">
                  Explore the collection
                </a>
                <div className="ov-arc-controls">
                  <button
                    type="button"
                    className="ov-arc-ctrl-btn"
                    onClick={handlePrev}
                    aria-label="Rotate arc backward"
                  >
                    <ArrowLeftIcon size={14} />
                  </button>
                  <button
                    type="button"
                    className="ov-arc-ctrl-btn ov-arc-ctrl-btn--text"
                    onClick={() => setIsPaused((p) => !p)}
                  >
                    {isPaused ? "Play" : "Pause"}
                  </button>
                  <button
                    type="button"
                    className="ov-arc-ctrl-btn"
                    onClick={handleNext}
                    aria-label="Rotate arc forward"
                  >
                    <ArrowRightIcon size={14} />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Dedicated Mobile Layout: Center Hero + Curved-Scroll 8-Product Strip */}
        {isMobile && !selectedProduct && (
          <div className="ov-arc-mobile">
            <p className="ov-arc-eyebrow">THE OVELLE ESSENTIALS</p>
            <h1 className="ov-arc-title">Your daily ritual, reimagined.</h1>
            <p className="ov-arc-desc">
              Thoughtfully presented skincare essentials for a simpler, more
              considered routine.
            </p>
            <div className="ov-arc-mobile-strip" aria-label="Eight Ovelle essentials">
              {products.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className="ov-arc-mobile-card"
                  onClick={() => handleSelectProduct(p)}
                >
                  <img src={p.image} alt={p.imageAlt} />
                  <span>{p.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Selected Product Focused View (replaces center cleanly without leaving page) */}
        {selectedProduct && !isExpanded && (
          <SelectedProductView
            product={selectedProduct}
            allProducts={products}
            onBackToOrbit={handleBackToOrbit}
            onExpand={() => setIsExpanded(true)}
            onSelectProduct={handleSelectProduct}
          />
        )}
      </div>

      {/* Expanded Full-Viewport Product Details Experience */}
      {selectedProduct && isExpanded && (
        <ExpandedProductDetails
          product={selectedProduct}
          allProducts={products}
          onClose={() => setIsExpanded(false)}
          onSelectRelated={(next) => {
            setSelectedProduct(next);
            setIsExpanded(false);
          }}
        />
      )}
    </section>
  );
}
