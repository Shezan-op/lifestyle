"use client";

import React, { useState } from "react";
import { SocialItem } from "@/types/brand";
import { AccessibleModal } from "@/components/common/AccessibleModal";
import { EditorialImage } from "@/components/common/EditorialImage";
import { PlayIcon } from "@/components/brand/BrandMotifs";

interface SocialShowcaseProps {
  id?: string;
  sectionClass: string;
  eyebrow: string;
  heading: string;
  subheading: string;
  handle: string;
  brandName: string;
  items: SocialItem[];
}

export function SocialShowcase({
  id = "social",
  sectionClass,
  eyebrow,
  heading,
  subheading,
  handle,
  brandName,
  items,
}: SocialShowcaseProps) {
  const [selected, setSelected] = useState<SocialItem | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  const reels = items
    .filter((item) => item.type === "reel")
    .sort((a, b) => a.displayOrder - b.displayOrder);
  const posts = items
    .filter((item) => item.type === "post")
    .sort((a, b) => a.displayOrder - b.displayOrder);

  return (
    <section id={id} className={sectionClass}>
      <div className="ea-container">
        <p style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: 14, opacity: 0.72 }}>
          {eyebrow}
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "end", gap: 16 }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.2rem, 4.4vw, 3.8rem)", lineHeight: 1.02, fontWeight: 500 }}>
            {heading}
          </h2>
          <p style={{ fontSize: "0.95rem", opacity: 0.75 }}>
            {subheading} · <strong>{handle}</strong>
          </p>
        </div>

        {/* Three 9:16 Reels */}
        <div className="social-grid-stagger" aria-label={`${brandName} Reels previews`}>
          {reels.map((reel) => (
            <button
              key={reel.id}
              type="button"
              className="social-item-reel"
              onClick={() => {
                setIsPaused(false);
                setSelected(reel);
              }}
              aria-label={`Preview reel: ${reel.title}`}
            >
              <EditorialImage
                src={reel.image}
                alt={reel.title}
                className="social-media-reel"
                objectPosition={reel.objectPosition || "50% 25%"}
                placeholderEyebrow={reel.eyebrow}
                placeholderLabel={reel.title}
              >
                <div className="social-overlay">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
                    <span style={{ fontSize: "0.66rem", letterSpacing: "0.16em", textTransform: "uppercase" }}>
                      {reel.duration || "REEL"}
                    </span>
                    <span className="social-play" aria-hidden="true">
                      <PlayIcon size={14} />
                    </span>
                  </div>
                  <div>
                    <p style={{ fontSize: "0.68rem", letterSpacing: "0.14em", textTransform: "uppercase", opacity: 0.85, marginBottom: 6 }}>
                      {reel.eyebrow}
                    </p>
                    <p className="social-title">{reel.title}</p>
                  </div>
                </div>
              </EditorialImage>
            </button>
          ))}
        </div>

        {/* Three 4:5 Feed Posts */}
        <div className="social-grid-stagger" style={{ marginTop: "clamp(48px, 6vw, 72px)" }} aria-label={`${brandName} Instagram post previews`}>
          {posts.map((post) => (
            <button
              key={post.id}
              type="button"
              className="social-item-post"
              onClick={() => setSelected(post)}
              aria-label={`View post: ${post.title}`}
            >
              <EditorialImage
                src={post.image}
                alt={post.title}
                className="social-media-post"
                objectPosition={post.objectPosition || "50% 25%"}
                placeholderEyebrow={post.eyebrow}
                placeholderLabel={post.title}
              />
              <span className="social-eyebrow">{post.eyebrow}</span>
              <span className="social-title">{post.title}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Reel Motion-Preview Modal */}
      <AccessibleModal
        isOpen={Boolean(selected && selected.type === "reel")}
        onClose={() => setSelected(null)}
        title={selected ? `Reel preview: ${selected.title}` : "Reel preview"}
        variant="reel"
      >
        {selected && selected.type === "reel" && (
          <div className={`ea-reel-stage ${isPaused ? "is-paused" : ""}`}>
            <img
              src={selected.image}
              alt={selected.title}
              style={{ objectPosition: selected.objectPosition || "50% 25%" }}
            />
            <div className="ea-reel-stage__scrim" />
            <div className="ea-reel-stage__top">
              <div className="ea-reel-stage__progress">
                <span />
              </div>
              <span className="ea-reel-badge">
                {brandName} · Motion Preview (no audio/video file attached)
              </span>
            </div>
            <div className="ea-reel-stage__bottom">
              <span className="ea-reel-badge">{selected.eyebrow}</span>
              <h3 className="ea-reel-stage__title">{selected.title}</h3>
              <p className="ea-reel-stage__caption">{selected.caption}</p>
              <div className="ea-reel-stage__controls">
                <button
                  type="button"
                  className="ea-reel-toggle"
                  onClick={() => setIsPaused((p) => !p)}
                >
                  {isPaused ? "Resume motion" : "Pause motion"}
                </button>
                <span className="ea-reel-badge">{handle}</span>
              </div>
            </div>
          </div>
        )}
      </AccessibleModal>

      {/* Post Caption Modal */}
      <AccessibleModal
        isOpen={Boolean(selected && selected.type === "post")}
        onClose={() => setSelected(null)}
        title={selected ? `Post preview: ${selected.title}` : "Post preview"}
        variant="narrow"
      >
        {selected && selected.type === "post" && (
          <div className="ea-post-modal-grid">
            <EditorialImage
              src={selected.image}
              alt={selected.title}
              className="ea-post-modal__image"
              objectPosition={selected.objectPosition || "50% 25%"}
              placeholderEyebrow={selected.eyebrow}
              placeholderLabel={selected.title}
            />
            <div className="ea-modal__body">
              <span className="ea-modal__eyebrow">
                {handle} · {selected.eyebrow}
              </span>
              <h3 className="ea-modal__title">{selected.title}</h3>
              <p className="ea-modal__desc">{selected.caption}</p>
              <p className="ea-modal__disclaimer">
                4:5 editorial Instagram feed creative concept for {brandName}.
              </p>
            </div>
          </div>
        )}
      </AccessibleModal>
    </section>
  );
}
