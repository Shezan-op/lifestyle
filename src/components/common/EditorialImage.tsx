"use client";

import React, { useState } from "react";

export type ImageShape = "arch" | "pill" | "circle" | "organic" | "slant" | "rect";

interface EditorialImageProps {
  src: string;
  alt: string;
  shape?: ImageShape;
  className?: string;
  objectPosition?: string;
  priority?: boolean;
  placeholderEyebrow?: string;
  placeholderLabel?: string;
  placeholderMeta?: string;
  children?: React.ReactNode;
}

export function EditorialImage({
  src,
  alt,
  shape = "rect",
  className = "",
  objectPosition = "50% 50%",
  priority = false,
  placeholderEyebrow = "VISUAL ASSET",
  placeholderLabel,
  placeholderMeta = "Art-directed photograph slot",
  children,
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`ea-media-frame ea-media-frame--${shape} ${className}`.trim()}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding={priority ? "sync" : "async"}
          style={{ objectPosition }}
          onError={() => setFailed(true)}
        />
      ) : (
        <div
          className="ea-media-placeholder"
          role="img"
          aria-label={alt}
        >
          <span className="ea-media-placeholder__eyebrow">{placeholderEyebrow}</span>
          <div className="ea-media-placeholder__center">
            <span className="ea-media-placeholder__label">
              {placeholderLabel || alt}
            </span>
            <span className="ea-media-placeholder__meta">{placeholderMeta}</span>
          </div>
          <span className="ea-media-placeholder__path">{src}</span>
        </div>
      )}
      {children}
    </div>
  );
}
