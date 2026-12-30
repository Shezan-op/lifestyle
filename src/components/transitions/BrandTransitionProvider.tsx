"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import { useRouter } from "next/navigation";

type TargetBrand = "taarika" | "ovelle" | "roveo" | "niva";

interface TransitionContextValue {
  navigateToBrand: (route: string, e?: React.MouseEvent) => void;
}

const TransitionContext = createContext<TransitionContextValue>({
  navigateToBrand: () => {},
});

export function useBrandTransition() {
  return useContext(TransitionContext);
}

const BRAND_SPLASH: Record<
  TargetBrand,
  { name: string; tagline: string; logo: string }
> = {
  taarika: {
    name: "Taarika Loom",
    tagline: "Tradition, reimagined for today.",
    logo: "/media/taarika-loom/taarika-loom-logo.webp",
  },
  ovelle: {
    name: "Ovelle Skin",
    tagline: "Less noise. More thoughtful skincare.",
    logo: "/media/ovelle-skin/ovelle-logo.webp",
  },
  roveo: {
    name: "Roveo",
    tagline: "Made to move. Designed to stand out.",
    logo: "/media/roveo/roveo-logo.webp",
  },
  niva: {
    name: "Niva Objects",
    tagline: "Make space for beautiful everyday things.",
    logo: "/media/niva-objects/niva-logo.webp",
  },
};

function detectBrand(route: string): TargetBrand | null {
  if (route.includes("taarika-loom")) return "taarika";
  if (route.includes("ovelle-skin")) return "ovelle";
  if (route.includes("roveo")) return "roveo";
  if (route.includes("niva-objects")) return "niva";
  return null;
}

export function BrandTransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [active, setActive] = useState<{
    brand: TargetBrand;
    phase: "enter" | "exit";
  } | null>(null);

  const navigateToBrand = useCallback(
    (route: string, e?: React.MouseEvent) => {
      const brand = detectBrand(route);
      const reduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (!brand || reduced) {
        if (e) e.preventDefault();
        router.push(route);
        return;
      }

      if (e) e.preventDefault();
      setActive({ brand, phase: "enter" });

      // Navigate smoothly once the curtain covers the viewport
      setTimeout(() => {
        router.push(route);
      }, 520);

      // Begin graceful exit reveal
      setTimeout(() => {
        setActive({ brand, phase: "exit" });
      }, 980);

      // Unmount curtain completely
      setTimeout(() => {
        setActive(null);
      }, 1480);
    },
    [router]
  );

  const meta = active ? BRAND_SPLASH[active.brand] : null;

  return (
    <TransitionContext.Provider value={{ navigateToBrand }}>
      {children}

      {active && meta && (
        <div
          className={`bt-curtain bt-curtain--${active.brand} is-${active.phase}`}
          aria-hidden="true"
          role="presentation"
        >
          {/* Brand-specific signature backdrop motif */}
          {active.brand === "taarika" && (
            <svg className="bt-taarika-arch" viewBox="0 0 360 440" fill="none">
              <path
                className="bt-draw"
                d="M40 420 V180 C40 94, 102 28, 180 28 C258 28, 320 94, 320 180 V420"
                stroke="#D6BD88"
                strokeWidth="2"
              />
              <path
                className="bt-draw-delay"
                d="M180 64 L190 92 L218 102 L190 112 L180 140 L170 112 L142 102 L170 92 Z"
                stroke="#B18A42"
                strokeWidth="1.6"
              />
            </svg>
          )}

          {active.brand === "ovelle" && (
            <div className="bt-ovelle-ripples">
              <span />
              <span />
              <span />
            </div>
          )}

          {active.brand === "roveo" && (
            <>
              <div className="bt-roveo-slash" />
              <span className="bt-roveo-bg-word">DROP 04</span>
            </>
          )}

          {active.brand === "niva" && (
            <div className="bt-niva-arch" />
          )}

          {/* Foreground Brand Identity */}
          <div className="bt-center">
            <div className="bt-logo-plate">
              <img src={meta.logo} alt={meta.name} />
            </div>
            <p className="bt-tagline">{meta.tagline}</p>
            <div className="bt-loader-bar">
              <span />
            </div>
          </div>
        </div>
      )}
    </TransitionContext.Provider>
  );
}
