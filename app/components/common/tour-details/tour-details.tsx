import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import styles from "./tour-details.module.css";

interface Props {
  tour: any;
}

/* Dates are stored as "YYYY-MM-DD"; format in UTC so the day never shifts. */
function formatDate(value?: string) {
  if (!value) return "To be announced";

  return new Date(value).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

function formatPrice(amount: number, currency = "INR") {
  return `${currency} ${Number(amount).toLocaleString("en-IN")}`;
}

export default async function TourDetails({ tour }: Props) {
  return (
    <>
      <Navbar />

      <main className={styles.page}>
        {/* =====================================================
            HERO / FULL WIDTH BANNER
            NO CHANGES
        ===================================================== */}

        <section
          className={styles.hero}
          style={{
            position: "relative",
            width: "100%",
            height: "calc(100vh - 90px)",
            minHeight: "700px",
            overflow: "hidden",
          }}
        >
          <img
            src={tour.coverImage}
            alt={tour.title}
            className={styles.heroImage}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center",
              display: "block",
            }}
          />

          <div
            className={styles.heroOverlay}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              background:
                "linear-gradient(90deg, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.55) 45%, rgba(0,0,0,0.20) 100%)",
            }}
          >
            <div
              className={styles.heroContent}
              style={{
                width: "min(1400px, 90%)",
                margin: "0 auto",
                color: "#fff",
              }}
            >
              <span
                className={styles.label}
                style={{
                  display: "inline-block",
                  background: "#a80000",
                  color: "#fff",
                  padding: "12px 22px",
                  marginBottom: "28px",
                  borderRadius: "4px",
                  fontSize: "15px",
                  fontWeight: 700,
                  letterSpacing: "1px",
                  textTransform: "uppercase",
                }}
              >
                {tour.tour?.name}
              </span>

              <h1
                style={{
                  maxWidth: "1000px",
                  margin: "0 0 25px",
                  color: "#fff",
                  fontFamily: 'Georgia, "Times New Roman", serif',
                  fontSize: "clamp(55px, 6vw, 100px)",
                  fontWeight: 700,
                  lineHeight: 0.98,
                }}
              >
                {tour.title}
              </h1>

              <p
                style={{
                  maxWidth: "1000px",
                  margin: 0,
                  color: "#fff",
                  fontSize: "20px",
                  lineHeight: 1.65,
                }}
              >
                {tour.overview}
              </p>
            </div>
          </div>
        </section>

        {/* =====================================================
            TOUR INFORMATION
        ===================================================== */}

        <section className={styles.infoSection}>
          <div className={styles.container}>
            <div className={styles.infoGrid}>
              <div className={styles.infoItem}>
                <span>Duration</span>
                <strong>{tour.duration}</strong>
              </div>

              <div className={styles.infoItem}>
                <span>Route</span>
                <strong>{tour.location}</strong>
              </div>

              <div className={styles.infoItem}>
                <span>Experience</span>
                <strong>{tour.tags?.join(", ")}</strong>
              </div>

              <div className={styles.infoItem}>
                <span>Tour Code</span>
                <strong>{tour.code}</strong>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            OVERVIEW
        ===================================================== */}

        <section className={styles.overviewSection}>
          <div className={styles.container}>
            <div className={styles.contentGrid}>
              <div className={styles.mainContent}>
                <span className={styles.sectionLabel}>DISCOVER INDIA</span>

                <h2>Tour Overview</h2>

                <div className={styles.overviewBox}>
                  <p className={styles.overview}>{tour.overview}</p>
                </div>

                {/* TOUR HIGHLIGHTS */}

                {tour.highlights?.length > 0 && (
                <div className={styles.highlights}>
                  <div className={styles.highlightsHeader}>
                    <span className={styles.highlightLabel}>
                      EXPERIENCE THE BEST
                    </span>

                    <h3>Tour Highlights</h3>
                  </div>

                  <div className={styles.highlightGrid}>
                    {tour.highlights.map((highlight, index) => (
                      <div className={styles.highlight} key={index}>
                        <span className={styles.highlightIcon}>✓</span>
                        <p>{highlight}</p>
                      </div>
                    ))}
                  </div>
                </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            ITINERARY
        ===================================================== */}

        {tour.itinerary?.length > 0 && (
        <section className={styles.itinerarySection}>
          <div className={styles.container}>
            <div className={styles.sectionHeading}>
              <span className={styles.sectionLabel}>YOUR JOURNEY</span>

              <h2>Day-Wise Itinerary</h2>
            </div>

            <div className={styles.itineraryLayout}>
              <div className={styles.itinerary}>
                {tour.itinerary.map((day) => (
                  <div className={styles.day} key={day.day}>
                    <div className={styles.dayNumber}>{day.day}</div>

                    <div className={styles.dayContent}>
                      <h3>{day.title}</h3>

                      <p>{day.description}</p>

                      {day.overnight && (
                        <div className={styles.overnight}>
                          Overnight: {day.overnight}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* =====================================================
                  ENQUIRY
              ===================================================== */}

              <aside className={styles.enquiryCard}>
                <h3>Enquire Now</h3>

                <p>
                  Fill in your details and our travel expert will contact you
                  shortly.
                </p>

                <input type="text" placeholder="Full Name" />

                <input type="email" placeholder="Email Address" />

                <input type="tel" placeholder="Mobile Number" />

                <div className={styles.dateField}>
                  <label htmlFor="start-date">Tour Date</label>

                  <input id="start-date" type="date" />
                </div>

                <input
                  type="number"
                  placeholder="Number of Travelers"
                  min="1"
                />

                {/* NUMBER OF NIGHTS */}

                <input type="number" placeholder="Number of Nights" min="1" />

                {/* SELECT HOTEL */}

                <select defaultValue="">
                  <option value="" disabled>
                    Select Hotel
                  </option>

                  <option value="5-star">5 Star</option>

                  <option value="4-star">4 Star</option>

                  <option value="3-star">3 Star</option>
                </select>

                <textarea placeholder="Additional Requirements" rows={4} />

                <button type="button" className={styles.enquiryButton}>
                  SEND ENQUIRY
                </button>
              </aside>
            </div>
          </div>
        </section>
        )}

        {/* =====================================================
            DATES & PRICING (OPTIONAL)
        ===================================================== */}

        {(tour.startDate ||
          tour.endDate ||
          tour.pricing?.length > 0 ||
          tour.registrationLink) && (
          <section className={styles.datesPricingSection}>
            <div className={styles.container}>
              <div className={styles.datesPricingGrid}>
                {(tour.startDate || tour.endDate) && (
                  <div className={styles.datesBox}>
                    <span className={styles.sectionLabel}>TRIP DATES</span>

                    <h2>When You Travel</h2>

                    <div className={styles.dateRow}>
                      <div>
                        <span>Start Date</span>
                        <strong>{formatDate(tour.startDate)}</strong>
                      </div>

                      <div>
                        <span>End Date</span>
                        <strong>{formatDate(tour.endDate)}</strong>
                      </div>
                    </div>
                  </div>
                )}

                {tour.pricing?.length > 0 && (
                  <div className={styles.pricingBox}>
                    <span className={styles.sectionLabel}>PRICING</span>

                    <h2>Price per Person</h2>

                    <ul>
                      {tour.pricing.map((option, index) => (
                        <li key={`${option.label}-${index}`}>
                          <div>
                            <strong>{option.label}</strong>
                            {option.note && <span>{option.note}</span>}
                          </div>

                          <b>
                            {formatPrice(option.pricePerPerson, option.currency)}
                          </b>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {tour.registrationLink && (
                <div className={styles.registerRow}>
                  <a
                    href={tour.registrationLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.registerButton}
                  >
                    Register Now →
                  </a>
                </div>
              )}
            </div>
          </section>
        )}

        {/* =====================================================
            GALLERY
        ===================================================== */}

        {tour.galleryImages?.length > 0 && (
          <section className={styles.gallerySection}>
            <div className={styles.container}>
              <div className={styles.sectionHeading}>
                <span className={styles.sectionLabel}>PHOTO GALLERY</span>

                <h2>Glimpses of the Journey</h2>
              </div>

              <div className={styles.galleryGrid}>
                {tour.galleryImages.map((image, index) => (
                  <a
                    key={image.url ?? index}
                    href={image.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.galleryItem}
                  >
                    <img
                      src={image.url}
                      alt={image.alt || `${tour.title} photo ${index + 1}`}
                      loading="lazy"
                    />
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* =====================================================
            INCLUSIONS / EXCLUSIONS
        ===================================================== */}

        {(tour.inclusions?.length > 0 || tour.exclusions?.length > 0) && (
        <section className={styles.inclusionSection}>
          <div className={styles.container}>
            <div className={styles.inclusionGrid}>
              {/* =====================================================
                  INCLUSIONS
              ===================================================== */}

              {tour.inclusions?.length > 0 && (
              <div className={styles.inclusionBox}>
                <div className={styles.inclusionHeader}>
                  <span className={styles.sectionLabel}>INCLUDED</span>

                  <h2>Inclusions</h2>

                  <p>What's included in your tour package</p>
                </div>

                <ul>
                  {tour.inclusions.map((item) => (
                    <li key={item}>
                      <span className={styles.inclusionIcon}>✓</span>

                      <span className={styles.inclusionText}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              )}

              {/* =====================================================
                  EXCLUSIONS
              ===================================================== */}

              {tour.exclusions?.length > 0 && (
              <div className={styles.inclusionBox}>
                <div className={styles.inclusionHeader}>
                  <span className={styles.sectionLabel}>NOT INCLUDED</span>

                  <h2>Exclusions</h2>

                  <p>Expenses not covered in the tour package</p>
                </div>

                <ul>
                  {tour.exclusions.map((item) => (
                    <li key={item}>
                      <span
                        className={`${styles.inclusionIcon} ${styles.exclusionIcon}`}
                      >
                        ✕
                      </span>

                      <span className={styles.inclusionText}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              )}
            </div>
          </div>
        </section>
        )}
      </main>

      <Footer />
    </>
  );
}
