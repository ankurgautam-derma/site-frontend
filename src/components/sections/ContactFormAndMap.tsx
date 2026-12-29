"use client";

import Image from "next/image";
import { FadeInUp } from "@/components/effects/FadeInUp";
import { RevealText } from "@/components/effects/RevealText";
import { SITE_INFO } from "@/data/site";
import { useJsonForm } from "@/lib/hooks/useJsonForm";
import { contactSchema, type ContactInput } from "@/lib/validations/forms";
import styles from "./ContactFormAndMap.module.css";

const INITIAL_CONTACT: ContactInput = {
  firstName: "",
  lastName: "",
  phone: "",
  email: "",
  message: "",
};

export function ContactFormAndMap() {
  const {
    values,
    setField,
    fieldErrors,
    submitting,
    statusMessage,
    handleSubmit,
  } = useJsonForm<ContactInput>({
    endpoint: "/api/contact",
    schema: contactSchema,
    initialValues: INITIAL_CONTACT,
  });

  return (
    <>
      <section className={styles.pageContactUs}>
        <div className="container">
          <div className="row">
            <div className="col-lg-4">
              <div className={styles.contactUsContent}>
                <div className="section-title">
                  <RevealText text="Reach Out for Your Perfect Look!" as="h2" />
                  <FadeInUp delay={0.2}>
                    <p>
                      Have questions or ready to begin your skincare journey?
                      Contact DermaTrust today for personalized consultations
                      and professional skin care.
                    </p>
                  </FadeInUp>
                </div>
              </div>
            </div>

            <div className="col-lg-8">
              <div className={styles.contactInfoList}>
                <FadeInUp delay={0.4} className={styles.contactInfoItem}>
                  <div className={styles.iconBox}>
                    <Image
                      src="/images/icon-phone.svg"
                      alt="Phone"
                      width={26}
                      height={26}
                    />
                  </div>
                  <div className={styles.contactInfoContent}>
                    <h3>Call for Appointments</h3>
                    <p>
                      <a href={SITE_INFO.phoneHref}>{SITE_INFO.phoneDisplay}</a>
                    </p>
                  </div>
                </FadeInUp>

                <FadeInUp delay={0.6} className={styles.contactInfoItem}>
                  <div className={styles.iconBox}>
                    <Image
                      src="/images/icon-mail.svg"
                      alt="Email"
                      width={26}
                      height={26}
                    />
                  </div>
                  <div className={styles.contactInfoContent}>
                    <h3>Email Us</h3>
                    <p>
                      <a href={`mailto:${SITE_INFO.emailClinic}`}>
                        {SITE_INFO.emailClinic}
                      </a>
                    </p>
                  </div>
                </FadeInUp>

                <FadeInUp delay={0.8} className={styles.contactInfoItem}>
                  <div className={styles.iconBox}>
                    <Image
                      src="/images/icon-location.svg"
                      alt="Clinic Location"
                      width={26}
                      height={26}
                    />
                  </div>
                  <div className={styles.contactInfoContent}>
                    <h3>Visit Our Clinic</h3>
                    <p>
                      {SITE_INFO.addressMultiline[0]}
                      <br />
                      {SITE_INFO.addressMultiline[1]}
                    </p>
                    <p>
                      <strong>Hours:</strong> {SITE_INFO.clinicHours}
                    </p>
                    <p>
                      <a
                        href={SITE_INFO.mapsDirectionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <strong>Get Directions ↗</strong>
                      </a>
                    </p>
                  </div>
                </FadeInUp>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.contactUsFormSection} id="contact-us">
        <div className="container">
          <div className={`row ${styles.noGutters}`}>
            <div className="col-lg-6">
              <div className={styles.contactForm}>
                <div className="section-title">
                  <RevealText text="Have Any Questions?" as="h2" />
                  <p>
                    Contact DermaTrust for appointments and personalized skin
                    and hair treatment consultations.
                  </p>
                </div>

                <FadeInUp>
                  <form onSubmit={handleSubmit} noValidate>
                    <div className="row">
                      <div className="form-group col-md-6 mb-4">
                        <label htmlFor="contact-fname" className={styles.srOnly}>
                          First Name
                        </label>
                        <input
                          type="text"
                          id="contact-fname"
                          name="firstName"
                          className={styles.formControl}
                          placeholder="First Name"
                          autoComplete="given-name"
                          value={values.firstName}
                          onChange={(e) =>
                            setField("firstName", e.target.value)
                          }
                          required
                        />
                        {fieldErrors.firstName && (
                          <div className="help-block with-errors">
                            {fieldErrors.firstName}
                          </div>
                        )}
                      </div>

                      <div className="form-group col-md-6 mb-4">
                        <label htmlFor="contact-lname" className={styles.srOnly}>
                          Last Name
                        </label>
                        <input
                          type="text"
                          id="contact-lname"
                          name="lastName"
                          className={styles.formControl}
                          placeholder="Last Name"
                          autoComplete="family-name"
                          value={values.lastName}
                          onChange={(e) => setField("lastName", e.target.value)}
                          required
                        />
                        {fieldErrors.lastName && (
                          <div className="help-block with-errors">
                            {fieldErrors.lastName}
                          </div>
                        )}
                      </div>

                      <div className="form-group col-md-6 mb-4">
                        <label htmlFor="contact-phone" className={styles.srOnly}>
                          Phone No
                        </label>
                        <input
                          type="tel"
                          id="contact-phone"
                          name="phone"
                          className={styles.formControl}
                          placeholder="Phone No"
                          autoComplete="tel"
                          value={values.phone}
                          onChange={(e) => setField("phone", e.target.value)}
                          required
                        />
                        {fieldErrors.phone && (
                          <div className="help-block with-errors">
                            {fieldErrors.phone}
                          </div>
                        )}
                      </div>

                      <div className="form-group col-md-6 mb-4">
                        <label htmlFor="contact-email" className={styles.srOnly}>
                          Email Address
                        </label>
                        <input
                          type="email"
                          id="contact-email"
                          name="email"
                          className={styles.formControl}
                          placeholder="E-mail"
                          autoComplete="email"
                          value={values.email}
                          onChange={(e) => setField("email", e.target.value)}
                          required
                        />
                        {fieldErrors.email && (
                          <div className="help-block with-errors">
                            {fieldErrors.email}
                          </div>
                        )}
                      </div>

                      <div className="form-group col-md-12 mb-5">
                        <label
                          htmlFor="contact-message"
                          className={styles.srOnly}
                        >
                          Write Your Message
                        </label>
                        <textarea
                          id="contact-message"
                          name="message"
                          className={`${styles.formControl} ${styles.textareaControl}`}
                          rows={4}
                          placeholder="Write Your Message..."
                          value={values.message}
                          onChange={(e) => setField("message", e.target.value)}
                          required
                        />
                        {fieldErrors.message && (
                          <div className="help-block with-errors">
                            {fieldErrors.message}
                          </div>
                        )}
                      </div>

                      <div className="col-lg-12">
                        <div className={styles.contactFormBtn}>
                          <button
                            type="submit"
                            className="btn-default"
                            disabled={submitting}
                          >
                            <span>
                              {submitting ? "Sending..." : "Submit Now"}
                            </span>
                          </button>

                          {statusMessage && (
                            <div
                              role="status"
                              className={`${styles.statusAlert} ${
                                statusMessage.type === "success"
                                  ? styles.statusSuccess
                                  : styles.statusError
                              }`}
                            >
                              {statusMessage.text}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </form>
                </FadeInUp>
              </div>
            </div>

            <div className="col-lg-6">
              <div className={styles.googleMapIframe}>
                <iframe
                  src={SITE_INFO.mapsEmbedUrl}
                  title="DermaTrust Clinic, Paschim Vihar, New Delhi"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
