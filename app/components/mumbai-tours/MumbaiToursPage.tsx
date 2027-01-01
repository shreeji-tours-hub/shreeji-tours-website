import type { ComponentProps } from "react";
import Link from "next/link";
import { Check, Clock, MapPin, MessageCircle, Phone } from "lucide-react";

import styles from "./MumbaiTours.module.css";
import ToursGrid from "@/app/components/common/tours-grid/tours-grid";
import { tourDetails } from "@/app/components/tours/TourDetailsData";
import { featuredForeignTours } from "@/app/components/foreign-tours/PopularForeignToursData";

const PHONE = "+91 9969422936";
const PHONE_LINK = "tel:+919969422936";
const WHATSAPP =
  "https://wa.me/919969422936?text=Hi%20Shreeji%20Tours%2C%20I%27d%20like%20a%20Mumbai%20tour%20quote.";

/* The Mumbai sightseeing package, from the shared tour data. */
const mumbaiTour = tourDetails.find((tour) => tour.slug === "mumbai-sightseeing");

/* Mumbai experiences that already appear on the site. */
const mumbaiExperiences = featuredForeignTours.filter((tour) =>
  ["elephanta-caves-tours", "food-culture-tours", "bollywood-experience"].includes(
    tour.slug,
  ),
);

type Props = {
  /** Mumbai tour packages from Sanity. */
  tours: ComponentProps<typeof ToursGrid>["tours"];
};

export default function MumbaiToursPage({ tours }: Props) {
  return (
    <main className={styles.page}>
      {/* =====================================================
          HERO
      ===================================================== */}
      <section className={styles.hero}>
        <img
          src={mumbaiTour?.image}
          alt="Gateway of India, Mumbai"
          className={styles.heroImage}
        />

        <div className={styles.heroOverlay} />

        <div className={styles.heroContent}>
          <span className={styles.label}>MUMBAI TOURS</span>

          <h1>Discover the City of Dreams</h1>

          <p>
            From the Gateway of India to the seafront of Marine Drive, explore
            Mumbai&apos;s landmarks, colonial heritage, street food and
            energetic local culture with a local team.
          </p>

          <div className={styles.heroActions}>
            <a href="#tours" className={styles.primaryButton}>
              View Tours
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
      </section>

      {/* =====================================================
          TOURS (FROM SANITY)
      ===================================================== */}
      {/* Scroll margin keeps the heading clear of the navbar and group tours strip. */}
      <div id="tours" style={{ scrollMarginTop: "120px" }}>
        <ToursGrid
          tours={tours}
          label="MUMBAI TOURS"
          title="Explore Our Mumbai Tours"
        />
      </div>

      {/* =====================================================
          PACKAGE
      ===================================================== */}
      {mumbaiTour && (
        <section id="package" className={styles.package}>
          <div className={styles.container}>
            <div className={styles.sectionHeading}>
              <span className={styles.label}>SIGHTSEEING PACKAGE</span>

              <h2>{mumbaiTour.title}</h2>

              <div className={styles.meta}>
                <span>
                  <Clock size={16} />
                  {mumbaiTour.duration}
                </span>

                <span>
                  <MapPin size={16} />
                  {mumbaiTour.destinations.join(" · ")}
                </span>
              </div>
            </div>

            <div className={styles.packageGrid}>
              <div className={styles.packageMain}>
                <p className={styles.overview}>{mumbaiTour.description}</p>

                <h3>Tour Highlights</h3>

                <ul className={styles.highlights}>
                  {mumbaiTour.highlights.map((highlight) => (
                    <li key={highlight}>
                      <Check size={15} />
                      {highlight}
                    </li>
                  ))}
                </ul>

                <h3>Day-Wise Itinerary</h3>

                <div className={styles.itinerary}>
                  {mumbaiTour.itinerary.map((day) => (
                    <div key={day.day} className={styles.day}>
                      <span className={styles.dayLabel}>{day.day}</span>

                      <div>
                        <h4>{day.title}</h4>

                        <p>{day.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <aside className={styles.packageSide}>
                <h3>Included</h3>

                <ul>
                  {mumbaiTour.inclusions.map((item) => (
                    <li key={item}>
                      <Check size={15} />
                      {item}
                    </li>
                  ))}
                </ul>

                <h3>Not Included</h3>

                <ul className={styles.excluded}>
                  {mumbaiTour.exclusions.map((item) => (
                    <li key={item}>
                      <span>×</span>
                      {item}
                    </li>
                  ))}
                </ul>

                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.sideButton}
                >
                  <MessageCircle size={16} />
                  Enquire on WhatsApp
                </a>
              </aside>
            </div>
          </div>
        </section>
      )}

      {/* =====================================================
          EXPERIENCES
      ===================================================== */}
      <section className={styles.experiences}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <span className={styles.label}>ADD TO YOUR TRIP</span>

            <h2>More Mumbai Experiences</h2>
          </div>

          <div className={styles.experienceGrid}>
            {mumbaiExperiences.map((experience) => (
              <div key={experience.slug} className={styles.experienceCard}>
                <div className={styles.experienceImage}>
                  <img src={experience.image} alt={experience.title} />
                </div>

                <div className={styles.experienceBody}>
                  <h3>{experience.title}</h3>

                  <p>{experience.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          CALL TO ACTION
      ===================================================== */}
      <section className={styles.cta}>
        <div className={styles.container}>
          <h2>Plan Your Mumbai Visit</h2>

          <p>
            Tell us your dates, group size and interests, and we will create a
            Mumbai plan with transport, hotels and guides.
          </p>

          <div className={styles.ctaActions}>
            <a href={PHONE_LINK} className={styles.primaryButton}>
              <Phone size={16} />
              {PHONE}
            </a>

            <Link href="/contact" className={styles.secondaryButton}>
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
