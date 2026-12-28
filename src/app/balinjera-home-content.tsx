import Image from "next/image";
import Link from "next/link";

import ScrollExpandMedia from "@/components/ui/scroll-expansion-hero";

import {
  BALINJERA_GOOGLE_WRITE_REVIEW_HREF,
  BALINJERA_REVIEWS,
  BALINJERA_REVIEW_PLATFORMS,
  BALINJERA_ORDER_HREF,
  balinjeraCopy,
  hrefWithLang,
  type BalinjeraLang,
} from "./balinjera-content";
import styles from "./balinjera-home.module.css";
import { ReviewsSection } from "./balinjera-reviews";
import { ReserveSection, SiteButton, arrowFor } from "./balinjera-shell";

export function HomePageContent({ lang }: { lang: BalinjeraLang }) {
  const copy = balinjeraCopy[lang];

  return (
    <>
      <ScrollExpandMedia
        mediaType="image"
        mediaSrc="/balinjera/hero.jpg"
        bgImageSrc="/balinjera/hero.jpg"
        title={copy.hero.title}
        date={copy.hero.eyebrow}
        body={copy.hero.body}
        expandOnHash
        preserveTitleLines
        priorityMedia
        theme="balinjera"
      />

      <section className={styles["foodIntro"]} id="about">
        <div className={[styles["splitCopy"], styles["introCopy"]].join(" ")}>
          <div className={styles["copyBlock"]}>
            <h2>{copy.intro.title}</h2>
            <p>{copy.intro.body}</p>
            <SiteButton href="/menu" lang={lang}>
              {copy.menuCta}
            </SiteButton>
          </div>
        </div>
      </section>

      <section className={styles["featureSection"]} id="menu">
        <div className={styles["cardsColumn"]}>
          <div className={styles["cardsGrid"]}>
            {copy.featureCards.map((card, index) => {
              const cardHref = "href" in card ? card.href : undefined;
              const mediaClass =
                card.media === "event"
                  ? styles["cardMediaEvent"]
                  : card.media === "products"
                    ? styles["cardMediaProducts"]
                    : styles["cardMediaRestaurant"];
              const mediaSrc =
                card.media === "event"
                  ? "/balinjera/event-card.jpg"
                  : card.media === "products"
                    ? "/balinjera/products-card.jpg"
                    : "/balinjera/food-table.jpg";
              const cardClass = [
                styles["featureCard"],
                index === 1 ? styles["cardGold"] : styles["cardBrown"],
              ].join(" ");
              const cardBody = (
                <>
                  <span
                    className={[styles["cardMedia"], mediaClass].join(" ")}
                    aria-hidden="true"
                  >
                    <Image
                      className={styles["decorativeImage"]}
                      src={mediaSrc}
                      alt=""
                      fill
                      sizes="(max-width: 767px) 88vw, (max-width: 1024px) 44vw, 20vw"
                      quality={65}
                    />
                  </span>
                  <span className={styles["cardContent"]}>
                    <h3>{card.title}</h3>
                    <p>{card.description}</p>
                    {cardHref ? (
                      <span className={styles["cardArrow"]}>{arrowFor()}</span>
                    ) : null}
                  </span>
                </>
              );

              if (cardHref) {
                return (
                  <Link
                    className={cardClass}
                    data-balinjera-animate="card"
                    href={hrefWithLang(cardHref, lang)}
                    key={card.title}
                  >
                    {cardBody}
                  </Link>
                );
              }

              return (
                <article
                  className={cardClass}
                  data-balinjera-animate="card"
                  key={card.title}
                >
                  {cardBody}
                </article>
              );
            })}
          </div>
        </div>
        <div className={[styles["splitCopy"], styles["offerCopy"]].join(" ")}>
          <div className={styles["copyBlock"]} data-balinjera-animate="fade-up">
            <p className={styles["eyebrow"]}>{copy.featureSeo.eyebrow}</p>
            <h2>{copy.featureSeo.title}</h2>
            {copy.featureSeo.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <span
            className={styles["offerImage"]}
            data-balinjera-animate="image"
            aria-hidden="true"
          >
            <Image
              className={[
                styles["decorativeImage"],
                styles["offerImageMedia"],
              ].join(" ")}
              src="/balinjera/food-table.jpg"
              alt=""
              fill
              sizes="(max-width: 767px) 90vw, 380px"
              quality={65}
            />
          </span>
        </div>
      </section>

      <section className={styles["nameSection"]}>
        <div
          className={[styles["splitImage"], styles["injeraImage"]].join(" ")}
          data-balinjera-animate="image"
        >
          <Image
            className={[
              styles["decorativeImage"],
              styles["splitImageMedia"],
            ].join(" ")}
            src="/balinjera/injera-wide.jpg"
            alt=""
            fill
            sizes="(max-width: 1024px) 100vw, 60vw"
            quality={65}
          />
          <Image
            className={styles["figure"]}
            src="/balinjera/figure.png"
            alt=""
            width={179}
            height={560}
          />
        </div>
        <div className={[styles["splitCopy"], styles["nameCopy"]].join(" ")}>
          <div className={styles["copyBlock"]} data-balinjera-animate="fade-up">
            <h2>{copy.name.title}</h2>
            <p>{copy.name.body}</p>
            <SiteButton href={BALINJERA_ORDER_HREF} lang={lang}>
              {copy.orderWolt}
            </SiteButton>
          </div>
        </div>
      </section>

      <ReviewsSection
        lang={lang}
        text={copy.reviews}
        reviews={BALINJERA_REVIEWS[lang]}
        platforms={BALINJERA_REVIEW_PLATFORMS}
        writeReviewHref={BALINJERA_GOOGLE_WRITE_REVIEW_HREF}
      />

      <section className={styles["faqSection"]}>
        <h2>{copy.faqTitle}</h2>
        <dl>
          {copy.faq.map((item) => (
            <div className={styles["faqItem"]} key={item.question}>
              <dt>{item.question}</dt>
              <dd>{item.answer}</dd>
            </div>
          ))}
        </dl>
      </section>

      <ReserveSection lang={lang} />
    </>
  );
}
