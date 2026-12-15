"use client";

import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { GoogleIcon, TripadvisorIcon } from "./balinjera-brand-icons";
import {
  BALINJERA_REVIEWS,
  BALINJERA_REVIEW_PLATFORMS,
  balinjeraCopy,
  type BalinjeraLang,
  type BalinjeraReviewPlatform,
} from "./balinjera-content";
import styles from "./balinjera-home.module.css";

const AUTO_ADVANCE_MS = 6000;

function PlatformIcon({ platform }: { platform: BalinjeraReviewPlatform }) {
  return platform === "google" ? (
    <GoogleIcon className={styles["reviewLogoGoogle"]} />
  ) : (
    <TripadvisorIcon className={styles["reviewLogoTripadvisor"]} />
  );
}

function Stars({ label, rating }: { label: string; rating: number }) {
  return (
    <span className={styles["reviewStars"]} role="img" aria-label={`${rating} ${label}`}>
      {"★★★★★".slice(0, Math.round(rating))}
      <span aria-hidden="true" className={styles["reviewStarsEmpty"]}>
        {"★★★★★".slice(Math.round(rating))}
      </span>
    </span>
  );
}

export function ReviewsSection({ lang }: { lang: BalinjeraLang }) {
  const copy = balinjeraCopy[lang];
  const text = copy.reviews;
  const reviews = BALINJERA_REVIEWS[lang];
  const trackRef = useRef<HTMLUListElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);
  const locale = lang === "he" ? "he-IL" : "en-US";

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(Boolean(entry?.isIntersecting)),
      { threshold: 0.25 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Moves by one card. `step` is logical: +1 = next (left in RTL, right in LTR).
  const move = useCallback(
    (step: 1 | -1) => {
      const track = trackRef.current;
      if (!track) return;
      const card = track.querySelector<HTMLElement>("li");
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      const distance = (card?.offsetWidth ?? track.clientWidth) + gap;
      const direction = lang === "he" ? -1 : 1;
      const atEnd =
        Math.abs(track.scrollLeft) + track.clientWidth >= track.scrollWidth - 4;
      const atStart = Math.abs(track.scrollLeft) <= 4;

      if (step === 1 && atEnd) {
        track.scrollTo({ left: 0, behavior: "smooth" });
        return;
      }
      if (step === -1 && atStart) {
        track.scrollTo({
          left: direction * (track.scrollWidth - track.clientWidth),
          behavior: "smooth",
        });
        return;
      }
      track.scrollBy({ left: step * direction * distance, behavior: "smooth" });
    },
    [lang]
  );

  const autoPlaying = !paused && !hovered && !focused && visible && !reducedMotion;

  useEffect(() => {
    if (!autoPlaying) return;
    const timer = window.setInterval(() => move(1), AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [autoPlaying, move]);

  const PrevIcon = lang === "he" ? ChevronRight : ChevronLeft;
  const NextIcon = lang === "he" ? ChevronLeft : ChevronRight;

  return (
    <section
      className={styles["reviewsSection"]}
      ref={sectionRef}
      aria-labelledby="home-reviews-title"
    >
      <div className={styles["reviewsHeader"]} data-balinjera-animate="fade-up">
        <div className={styles["quoteMark"]} aria-hidden="true">
          <span>“</span>
        </div>
        <p className={styles["eyebrow"]}>{text.eyebrow}</p>
        <h2 id="home-reviews-title">{text.title}</h2>
        <ul className={styles["reviewBadges"]}>
          {(Object.keys(BALINJERA_REVIEW_PLATFORMS) as BalinjeraReviewPlatform[]).map(
            (key) => {
              const platform = BALINJERA_REVIEW_PLATFORMS[key];
              return (
                <li key={key}>
                  <a
                    className={styles["reviewBadge"]}
                    href={platform.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${text.allLabel}${platform.name}: ${platform.rating} ${text.starsLabel}, ${platform.countFloor.toLocaleString(locale)}+ ${text.countLabel}`}
                  >
                    <PlatformIcon platform={key} />
                    <span className={styles["reviewBadgeText"]}>
                      <span className={styles["reviewBadgeName"]}>{platform.name}</span>
                      <span className={styles["reviewBadgeScore"]}>
                        <strong>{platform.rating.toFixed(1)}</strong>
                        <Stars label={text.starsLabel} rating={platform.rating} />
                      </span>
                      <span className={styles["reviewBadgeCount"]}>
                        {platform.countFloor.toLocaleString(locale)}+ {text.countLabel}
                      </span>
                    </span>
                  </a>
                </li>
              );
            }
          )}
        </ul>
      </div>

      <div
        className={styles["reviewsCarousel"]}
        role="region"
        aria-roledescription="carousel"
        aria-label={text.carouselLabel}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setFocused(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setFocused(false);
          }
        }}
      >
        <ul
          className={styles["reviewsTrack"]}
          ref={trackRef}
          aria-live={autoPlaying ? "off" : "polite"}
        >
          <li className={styles["reviewCard"]} aria-roledescription="slide">
            <blockquote>{copy.quote.body}</blockquote>
            <p className={styles["reviewFooter"]}>
              <span className={styles["reviewAuthor"]}>
                <strong>{copy.quote.cite}</strong>
                <span>{text.guestLabel}</span>
              </span>
            </p>
          </li>
          {reviews.map((review) => {
            const platform = BALINJERA_REVIEW_PLATFORMS[review.platform];
            return (
              <li
                className={styles["reviewCard"]}
                aria-roledescription="slide"
                key={`${review.platform}-${review.author}`}
              >
                <Stars label={text.starsLabel} rating={review.rating} />
                <blockquote>{review.text}</blockquote>
                <p className={styles["reviewFooter"]}>
                  <span className={styles["reviewAuthor"]}>
                    <strong dir="auto">{review.author}</strong>
                    <span>{review.year}</span>
                  </span>
                  <a
                    className={styles["reviewSource"]}
                    href={platform.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${text.allLabel}${platform.name}`}
                  >
                    <PlatformIcon platform={review.platform} />
                    <span>{platform.name}</span>
                  </a>
                </p>
              </li>
            );
          })}
        </ul>

        <div className={styles["reviewsControls"]}>
          <button type="button" onClick={() => move(-1)} aria-label={text.previous}>
            <PrevIcon aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setPaused((value) => !value)}
            aria-label={paused ? text.play : text.pause}
            aria-pressed={paused}
          >
            {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
          </button>
          <button type="button" onClick={() => move(1)} aria-label={text.next}>
            <NextIcon aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
