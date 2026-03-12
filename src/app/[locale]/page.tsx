"use client";

import { useTranslations } from "next-intl";

function SplitText({
  text,
  baseDelay = 0,
  stagger = 0.045,
}: {
  text: string;
  baseDelay?: number;
  stagger?: number;
}) {
  return (
    <>
      {text.split("").map((char, i) => (
        <span
          key={i}
          className="hero__char"
          style={{ animationDelay: `${baseDelay + i * stagger}s` }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </>
  );
}

export default function Home() {
  const t = useTranslations("hero");

  return (
    <section className="hero">
      {/* Corner accents */}
      <div className="hero__corner hero__corner--tl" aria-hidden="true" />
      <div className="hero__corner hero__corner--tr" aria-hidden="true" />
      <div className="hero__corner hero__corner--bl" aria-hidden="true" />
      <div className="hero__corner hero__corner--br" aria-hidden="true" />

      {/* Top label */}
      <div className="hero__top-label">
        <span>{t("topLabel")}</span>
      </div>

      {/* Brand name */}
      <h1 className="hero__brand">
        <span className="hero__brand-line">
          <SplitText text={t("brandLine1")} baseDelay={0.6} />
        </span>
        <span className="hero__brand-line">
          <SplitText text={t("brandLine2")} baseDelay={1.0} />
        </span>
      </h1>

      {/* Repeating light sweep across brand */}
      <div className="hero__sweep" aria-hidden="true" />

      {/* Divider */}
      <div className="hero__divider" aria-hidden="true" />

      {/* Coming Soon */}
      <span className="hero__coming-soon">{t("comingSoon")}</span>

      {/* Tagline */}
      <p className="hero__tagline">{t("tagline")}</p>

      {/* CTA */}
      <a href={`mailto:${t("contactLabel")}`} className="hero__cta">
        {t("cta")}
      </a>

      {/* Bottom contact */}
      <div className="hero__contact">
        <a href={`mailto:${t("contactLabel")}`}>{t("contactLabel")}</a>
      </div>
    </section>
  );
}
