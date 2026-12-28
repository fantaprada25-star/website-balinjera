"use client";

import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { GoogleIcon, TripadvisorIcon } from "./balinjera-brand-icons";
// Types only: a value import would ship the whole bilingual content file to the browser.
import type {
  BALINJERA_REVIEW_PLATFORMS,
  balinjeraCopy,
  BalinjeraLang,
  BalinjeraReview,
} from "./balinjera-content";
import styles from "./balinjera-home.module.css";

const AUTO_ADVANCE_MS = 6000;
const STARS = "★★★★★";
// Background colours of Google's default letter avatars.
const AVATAR_COLORS = ["#1a73e8", "#c5221f", "#188038", "#8430ce", "#b06000", "#00796b"];

function Stars({ label, rating }: { label: string; rating: number }) {
  return (
    <span className={styles["reviewStars"]} role="img" aria-label={`${rating} ${label}`}>
      <span aria-hidden="true">{STARS}</span>
      <span
        aria-hidden="true"
        className={styles["reviewStarsFill"]}
        style={{ width: `${(rating / 5) * 100}%` }}
      >
        {STARS}
      </span>
    </span>
  );
}

type ReviewsSectionProps = {
  lang: BalinjeraLang;
  text: (typeof balinjeraCopy)[BalinjeraLang]["reviews"];
  reviews: readonly BalinjeraReview[];
  platforms: typeof BALINJERA_REVIEW_PLATFORMS;
  writeReviewHref: string;
};

export function ReviewsSection({
  lang,
  text,
  reviews,
  platforms,
  writeReviewHref,
}: ReviewsSectionProps) {
  const { google, tripadvisor } = platforms;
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
        <p className={styles["eyebrow"]}>{text.eyebrow}</p>
        <h2 id="home-reviews-title">{text.title}</h2>
      </div>

      <div className={styles["reviewsSummary"]}>
        <GoogleIcon className={styles["reviewsSummaryLogo"]} />
        <div className={styles["reviewsSummaryText"]}>
          <p className={styles["reviewsSummaryName"]}>{text.businessName}</p>
          <p className={styles["reviewsSummaryScore"]}>
            <strong>{google.rating.toFixed(1)}</strong>
            <Stars label={text.starsLabel} rating={google.rating} />
            <a
              href={google.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${text.allLabel}${google.name}: ${google.count.toLocaleString(locale)} ${text.countLabel}`}
            >
              {google.count.toLocaleString(locale)} {text.countLabel}
            </a>
          </p>
        </div>
        <a
          className={styles["reviewsWrite"]}
          href={writeReviewHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={text.writeLabel}
        >
          {text.write}
        </a>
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
          {reviews.map((review, index) => (
            <li
              className={styles["reviewCard"]}
              aria-roledescription="slide"
              key={review.author}
            >
              <div className={styles["reviewHead"]}>
                <span
                  className={styles["reviewAvatar"]}
                  style={{ background: AVATAR_COLORS[index % AVATAR_COLORS.length] }}
                  aria-hidden="true"
                >
                  {review.author.charAt(0)}
                </span>
                <strong className={styles["reviewAuthor"]}>
                  <bdi>{review.author}</bdi>
                </strong>
                <GoogleIcon className={styles["reviewCardLogo"]} />
              </div>
              <p className={styles["reviewMeta"]}>
                <Stars label={text.starsLabel} rating={review.rating} />
                <span>{review.year}</span>
              </p>
              <blockquote dir="auto">{review.text}</blockquote>
            </li>
          ))}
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

      <p className={styles["reviewsLinks"]}>
        <a href={google.href} target="_blank" rel="noopener noreferrer">
          {text.allLabel}
          {google.name}
        </a>
        <a
          className={styles["reviewsTripadvisor"]}
          href={tripadvisor.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          <TripadvisorIcon />
          <span>
            {tripadvisor.name} <bdi>{tripadvisor.rating.toFixed(1)}</bdi> ·{" "}
            <bdi dir="ltr">{tripadvisor.countFloor.toLocaleString(locale)}+</bdi>{" "}
            {text.countLabel}
          </span>
        </a>
      </p>
    </section>
  );
}
