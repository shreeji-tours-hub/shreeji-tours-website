import Link from "next/link";
import {
  Check,
  ChevronRight,
  Phone,
  MessageCircle,
  Heart,
  Briefcase,
  Users,
  Bus,
} from "lucide-react";

import styles from "./EventsMice.module.css";
import {
  eventsHero,
  eventsIntro,
  eventCategories,
  weddingIntro,
  weddingServices,
  miceIntro,
  miceServices,
  corporateTravel,
  whyChooseUs,
  eventsCta,
} from "./EventsMiceData";

const PHONE = "+91 9969422936";
const PHONE_LINK = "tel:+919969422936";
const WHATSAPP = "https://wa.me/919969422936?text=Hi%20Shreeji%20Events%2C%20I%27d%20like%20to%20plan%20an%20event.";

const categoryIcons = [Heart, Briefcase, Users, Bus];

export default function EventsMicePage() {
  return (
    <main className={styles.page}>
      {/* =====================================================
          HERO
      ===================================================== */}
      <section className={styles.hero}>
        <div className={styles.heroText}>
          <span className={styles.label}>{eventsHero.label}</span>

          <h1>{eventsHero.title}</h1>

          <p className={styles.heroIntro}>{eventsHero.intro}</p>

          <p className={styles.tagline}>{eventsHero.tagline}</p>

          <div className={styles.heroActions}>
            <a href="#enquire" className={styles.primaryButton}>
              Plan Your Event
            </a>

            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.secondaryButton}
            >
              WhatsApp Us
            </a>
          </div>
        </div>

        <div className={styles.heroImageWrap}>
          <img
            src={eventsHero.image}
            alt={eventsHero.imageAlt}
            className={styles.heroImage}
          />
        </div>
      </section>

      {/* =====================================================
          INTRO
      ===================================================== */}
      <section className={styles.intro}>
        <div className={styles.container}>
          <div className={styles.introText}>
            {eventsIntro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          EVENT CATEGORIES
      ===================================================== */}
      <section className={styles.categories}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <span className={styles.label}>OUR EVENT SERVICES</span>

            <h2>Every Occasion, Fully Managed</h2>
          </div>

          <div className={styles.categoryGrid}>
            {eventCategories.map((category, index) => {
              const Icon = categoryIcons[index];

              return (
                <a
                  key={category.title}
                  href={category.href}
                  className={styles.categoryCard}
                >
                  <div className={styles.categoryImageWrap}>
                    <img
                      src={category.image}
                      alt={category.imageAlt}
                    />
                  </div>

                  <div className={styles.categoryBody}>
                    <span className={styles.categoryIcon}>
                      <Icon size={18} />
                    </span>

                    <h3>{category.title}</h3>

                    <p>{category.description}</p>

                    <span className={styles.categoryLink}>
                      Explore <ChevronRight size={16} />
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================
          WEDDINGS
      ===================================================== */}
      <section id="weddings" className={styles.weddings}>
        <div className={styles.container}>
          <div className={styles.splitGrid}>
            <div className={styles.splitText}>
              <span className={styles.label}>{weddingIntro.label}</span>

              <h2>{weddingIntro.title}</h2>

              {weddingIntro.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className={styles.splitImage}>
              <img src={weddingIntro.image} alt={weddingIntro.imageAlt} />
            </div>
          </div>

          <h3 className={styles.subheading}>Our Wedding Services</h3>

          <div className={styles.serviceGrid}>
            {weddingServices.map((service) => (
              <div key={service.title} className={styles.serviceCard}>
                <h4>{service.title}</h4>

                <ul>
                  {service.items.map((item) => (
                    <li key={item}>
                      <Check size={15} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          MICE
      ===================================================== */}
      <section id="mice" className={styles.mice}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <span className={styles.label}>{miceIntro.label}</span>

            <h2>{miceIntro.title}</h2>

            {miceIntro.paragraphs.map((paragraph) => (
              <p key={paragraph} className={styles.centerText}>
                {paragraph}
              </p>
            ))}
          </div>

          <div className={styles.miceGrid}>
            {miceServices.map((service) => (
              <article key={service.title} className={styles.miceCard}>
                <div className={styles.miceImageWrap}>
                  <img src={service.image} alt={service.imageAlt} />
                </div>

                <div className={styles.miceBody}>
                  <h3>{service.title}</h3>

                  <p className={styles.miceDescription}>
                    {service.description}
                  </p>

                  <ul>
                    {service.items.map((item) => (
                      <li key={item}>
                        <Check size={15} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          CORPORATE TRAVEL & HOSPITALITY
      ===================================================== */}
      <section id="travel" className={styles.travel}>
        <div className={styles.container}>
          <div className={styles.splitGrid}>
            <div className={styles.splitText}>
              <span className={styles.label}>{corporateTravel.label}</span>

              <h2>{corporateTravel.title}</h2>

              <p>{corporateTravel.intro}</p>

              <ul className={styles.twoColumnList}>
                {corporateTravel.items.map((item) => (
                  <li key={item}>
                    <Check size={15} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.splitImage}>
              <img
                src={corporateTravel.image}
                alt={corporateTravel.imageAlt}
              />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          WHY CHOOSE US
      ===================================================== */}
      <section className={styles.why}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <span className={styles.label}>{whyChooseUs.label}</span>

            <h2>{whyChooseUs.title}</h2>
          </div>

          <div className={styles.featureGrid}>
            {whyChooseUs.features.map((feature) => (
              <div key={feature.title} className={styles.feature}>
                <span className={styles.featureIcon}>
                  <Check size={18} />
                </span>

                <h3>{feature.title}</h3>

                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          CALL TO ACTION
      ===================================================== */}
      <section id="enquire" className={styles.cta}>
        <div className={styles.ctaImageWrap}>
          <img src={eventsCta.image} alt={eventsCta.imageAlt} />
        </div>

        <div className={styles.ctaCard}>
          <h2>{eventsCta.title}</h2>

          <p>{eventsCta.description}</p>

          <div className={styles.ctaActions}>
            <a href={PHONE_LINK} className={styles.primaryButton}>
              <Phone size={16} />
              {PHONE}
            </a>

            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.secondaryButton}
            >
              <MessageCircle size={16} />
              WhatsApp Us
            </a>
          </div>

          <p className={styles.ctaNote}>
            Prefer a tour instead?{" "}
            <Link href="/groups">Browse our group tours</Link>.
          </p>
        </div>
      </section>
    </main>
  );
}
