"use client";

import Image from "next/image";
import { FadeInUp } from "@/components/effects/FadeInUp";
import { RevealText } from "@/components/effects/RevealText";
import { useJsonForm } from "@/lib/hooks/useJsonForm";
import { appointmentSchema, type AppointmentInput } from "@/lib/validations/forms";
import styles from "./AppointmentSection.module.css";

interface AppointmentSectionProps {
  sourcePage?: string;
}

function formatBookingDate(dateStr: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr.trim());
  const parsed = match
    ? new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])))
    : new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(parsed);
}

export function AppointmentSection({
  sourcePage = "/",
}: AppointmentSectionProps) {
  const initialValues: AppointmentInput = {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    preferredDate: "",
    preferredTime: "",
    treatment: "",
    specialist: "dr-priya-kaushik",
    sourcePage,
  };

  const {
    values,
    setField,
    fieldErrors,
    submitting,
    statusMessage,
    handleSubmit,
  } = useJsonForm<AppointmentInput>({
    endpoint: "/api/appointments",
    schema: appointmentSchema,
    initialValues,
    formatSuccessMessage: (submitted) => {
      const formattedDate = formatBookingDate(submitted.preferredDate);
      const timeLabel = submitted.preferredTime
        ? ` (${submitted.preferredTime})`
        : " (Time to be confirmed on call)";
      return `Appointment request received for ${formattedDate}${timeLabel}. Our team will call you shortly to confirm.`;
    },
  });

  return (
    <section className={styles.ourAppointment}>
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6 order-lg-1 order-2">
            <div className={styles.ourAppointmentImage}>
              <figure>
                <Image
                  src="/images/doctor.png"
                  alt="Skincare consultation"
                  width={540}
                  height={620}
                />
              </figure>
            </div>
          </div>

          <div className="col-lg-6 order-lg-2 order-1">
            <div className={styles.appointmentForm}>
              <div className={`section-title ${styles.sectionIntro}`}>
                <FadeInUp>
                  <h3>Book Your Visit</h3>
                </FadeInUp>
                <RevealText
                  text="Your Journey to Radiant Skin Starts Here"
                  as="h2"
                />
                <p>
                  Schedule a personalized consultation with our skincare experts
                  and discover the right treatment for your skin.
                </p>
              </div>

              <FadeInUp delay={0.2}>
                <form onSubmit={handleSubmit} noValidate>
                  <div className="row">
                    <div className="form-group col-md-6 mb-4">
                      <label htmlFor="appt-fname" className={styles.srOnly}>
                        First Name
                      </label>
                      <input
                        id="appt-fname"
                        type="text"
                        name="firstName"
                        className={styles.formControl}
                        placeholder="First Name"
                        autoComplete="given-name"
                        value={values.firstName}
                        onChange={(e) => setField("firstName", e.target.value)}
                        required
                      />
                      {fieldErrors.firstName && (
                        <div className="help-block with-errors">
                          {fieldErrors.firstName}
                        </div>
                      )}
                    </div>

                    <div className="form-group col-md-6 mb-4">
                      <label htmlFor="appt-lname" className={styles.srOnly}>
                        Last Name
                      </label>
                      <input
                        id="appt-lname"
                        type="text"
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
                      <label htmlFor="appt-email" className={styles.srOnly}>
                        Email Address
                      </label>
                      <input
                        id="appt-email"
                        type="email"
                        name="email"
                        className={styles.formControl}
                        placeholder="Email Address"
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

                    <div className="form-group col-md-6 mb-4">
                      <label htmlFor="appt-phone" className={styles.srOnly}>
                        Phone Number
                      </label>
                      <input
                        id="appt-phone"
                        type="tel"
                        name="phone"
                        className={styles.formControl}
                        placeholder="Phone Number"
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
                      <label htmlFor="appt-date" className={styles.srOnly}>
                        Preferred Appointment Date
                      </label>
                      <input
                        id="appt-date"
                        type="date"
                        name="preferredDate"
                        className={styles.formControl}
                        aria-label="Preferred appointment date"
                        value={values.preferredDate}
                        onChange={(e) =>
                          setField("preferredDate", e.target.value)
                        }
                        required
                      />
                      {fieldErrors.preferredDate && (
                        <div className="help-block with-errors">
                          {fieldErrors.preferredDate}
                        </div>
                      )}
                    </div>

                    <div className="form-group col-md-6 mb-4">
                      <label htmlFor="appt-time" className={styles.srOnly}>
                        Preferred Time Slot
                      </label>
                      <select
                        id="appt-time"
                        name="preferredTime"
                        className={`${styles.formControl} ${styles.formSelect}`}
                        value={values.preferredTime ?? ""}
                        onChange={(e) =>
                          setField("preferredTime", e.target.value)
                        }
                      >
                        <option value="">Preferred Time Slot (Optional)</option>
                        <option value="11:00 AM - 01:00 PM">
                          11:00 AM – 01:00 PM
                        </option>
                        <option value="01:00 PM - 03:00 PM">
                          01:00 PM – 03:00 PM
                        </option>
                        <option value="03:00 PM - 05:30 PM">
                          03:00 PM – 05:30 PM
                        </option>
                        <option value="05:30 PM - 08:00 PM">
                          05:30 PM – 08:00 PM
                        </option>
                      </select>
                    </div>

                    <div className="form-group col-md-6 mb-4">
                      <label htmlFor="appt-treatment" className={styles.srOnly}>
                        Select Treatment
                      </label>
                      <select
                        id="appt-treatment"
                        name="treatment"
                        className={`${styles.formControl} ${styles.formSelect}`}
                        value={values.treatment}
                        onChange={(e) => setField("treatment", e.target.value)}
                        required
                      >
                        <option value="" disabled>
                          Select Treatment
                        </option>
                        <option value="skin-consultation">
                          Skin Consultation
                        </option>
                        <option value="hydra-facial">HydraFacial</option>
                        <option value="chemical-peel">Chemical Peel</option>
                        <option value="acne-treatment">Acne Treatment</option>
                        <option value="anti-aging">Anti-Aging Treatment</option>
                        <option value="skin-rejuvenation">
                          Skin Rejuvenation
                        </option>
                        <option value="laser-treatment">Laser Treatment</option>
                        <option value="other">Other Treatment</option>
                      </select>
                      {fieldErrors.treatment && (
                        <div className="help-block with-errors">
                          {fieldErrors.treatment}
                        </div>
                      )}
                    </div>

                    <div className="form-group col-md-6 mb-4">
                      <label htmlFor="appt-doctor" className={styles.srOnly}>
                        Choose Your Specialist
                      </label>
                      <select
                        id="appt-doctor"
                        name="specialist"
                        className={`${styles.formControl} ${styles.formSelect}`}
                        value={values.specialist}
                        onChange={(e) => setField("specialist", e.target.value)}
                        required
                      >
                        <option value="" disabled>
                          Choose Your Specialist
                        </option>
                        <option value="dr-priya-kaushik">
                          Dr. Priya Kaushik (MD Dermatologist)
                        </option>
                        <option value="no-preference">
                          Any Available Specialist
                        </option>
                      </select>
                      {fieldErrors.specialist && (
                        <div className="help-block with-errors">
                          {fieldErrors.specialist}
                        </div>
                      )}
                    </div>

                    <div className="col-lg-12 mb-3">
                      <p style={{ fontSize: "12px", opacity: 0.85, margin: 0 }}>
                        Clinic Hours: Mon, Wed–Sun: 11:00 AM – 8:00 PM (Tue:
                        Closed). Your preferred slot is subject to approval and
                        our team will call you to confirm.
                      </p>
                    </div>

                    <div className="col-lg-12">
                      <div className={styles.submitWrap}>
                        <button
                          type="submit"
                          className={styles.submitBtn}
                          disabled={submitting}
                        >
                          {submitting ? "Booking..." : "Book My Appointment"}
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
        </div>
      </div>
    </section>
  );
}
