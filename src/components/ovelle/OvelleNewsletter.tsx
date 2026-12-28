"use client";

import React, { useState } from "react";

export function OvelleNewsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "demo-ok">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!valid) {
      setStatus("error");
      return;
    }
    setStatus("demo-ok");
  };

  return (
    <section id="newsletter" className="ov-newsletter">
      <div className="ea-container ov-newsletter__inner">
        <p className="ov-eyebrow">Community</p>
        <h2 className="ov-section-title">A little more care in your inbox.</h2>
        <p className="ov-newsletter__desc">
          Discover thoughtful routines, product stories and the little things that
          make everyday care easier.
        </p>

        <form className="ov-newsletter__form" onSubmit={handleSubmit} noValidate>
          <label htmlFor="ov-email" className="sr-only">
            Email address
          </label>
          <input
            id="ov-email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status !== "idle") setStatus("idle");
            }}
            aria-invalid={status === "error"}
          />
          <button type="submit" className="ov-btn">
            Subscribe
          </button>
        </form>

        {status === "error" && (
          <p className="ov-newsletter__msg is-error" role="alert">
            Please enter a valid email address.
          </p>
        )}
        {status === "demo-ok" && (
          <p className="ov-newsletter__msg is-ok" role="status">
            Email validated — no subscription was sent because this is a fictional portfolio showcase without a mailing backend.
          </p>
        )}
      </div>
    </section>
  );
}
