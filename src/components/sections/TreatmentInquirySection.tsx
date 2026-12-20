"use client";

import { useJsonForm } from "@/lib/hooks/useJsonForm";
import { inquirySchema, type InquiryInput } from "@/lib/validations/forms";
import styles from "./TreatmentInquirySection.module.css";

interface TreatmentInquirySectionProps {
  treatmentPage: string;
}

export function TreatmentInquirySection({
  treatmentPage,
}: TreatmentInquirySectionProps) {
  const initialValues: InquiryInput = {
    fullName: "",
    phone: "",
    email: "",
    concern: "",
    message: "",
    treatmentPage,
  };

  const {
    values,
    setField,
    fieldErrors,
    submitting,
    statusMessage,
    handleSubmit,
  } = useJsonForm<InquiryInput>({
    endpoint: "/api/inquiries",
    schema: inquirySchema,
    initialValues,
  });

  return (
    <section className={styles.dermaInquirySection} id="derma-inquiry">
      <div className="container">
        <div className={styles.dermaInquiryWrapper}>
          <div className={styles.dermaInquiryContent}>
            <span className={styles.dermaInquiryKicker}>
              YOUR SKIN DESERVES EXPERT CARE
            </span>

            <h2>Let&apos;s Talk About Your Skin</h2>

            <p>
              Have a skin concern or need guidance on treatment options? Send us
              an inquiry and our team can help you with the next steps for a
              consultation.
            </p>

            <div className={styles.dermaInquiryPoints}>
              <div>
                <i className="fa-solid fa-circle-check" aria-hidden="true" />
                Personalized skin care guidance
              </div>
              <div>
                <i className="fa-solid fa-circle-check" aria-hidden="true" />
                Consultation based on your concerns
              </div>
              <div>
                <i className="fa-solid fa-circle-check" aria-hidden="true" />
                Information about suitable treatment options
              </div>
            </div>
          </div>

          <div className={styles.dermaInquiryFormBox}>
            <h3>Send an Inquiry</h3>
            <p>Share your details and skin concern below.</p>

            <form onSubmit={handleSubmit} noValidate>
              <div className="row">
                <div className="col-md-6">
                  <div className={styles.dermaFormGroup}>
                    <label htmlFor="derma-name">Full Name</label>
                    <input
                      type="text"
                      id="derma-name"
                      name="fullName"
                      placeholder="Enter your name"
                      autoComplete="name"
                      value={values.fullName}
                      onChange={(e) => setField("fullName", e.target.value)}
                      required
                    />
                    {fieldErrors.fullName && (
                      <div className="help-block with-errors">
                        {fieldErrors.fullName}
                      </div>
                    )}
                  </div>
                </div>

                <div className="col-md-6">
                  <div className={styles.dermaFormGroup}>
                    <label htmlFor="derma-phone">Phone Number</label>
                    <input
                      type="tel"
                      id="derma-phone"
                      name="phone"
                      placeholder="Enter phone number"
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
                </div>

                <div className="col-12">
                  <div className={styles.dermaFormGroup}>
                    <label htmlFor="derma-email">Email Address</label>
                    <input
                      type="email"
                      id="derma-email"
                      name="email"
                      placeholder="Enter your email"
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
                </div>

                <div className="col-12">
                  <div className={styles.dermaFormGroup}>
                    <label htmlFor="derma-concern">Your Skin Concern</label>
                    <select
                      id="derma-concern"
                      name="concern"
                      value={values.concern}
                      onChange={(e) => setField("concern", e.target.value)}
                      required
                    >
                      <option value="">Select your concern</option>
                      <option value="Acne and acne scars">
                        Acne &amp; Acne Scars
                      </option>
                      <option value="Pigmentation and melasma">
                        Pigmentation &amp; Melasma
                      </option>
                      <option value="Skin allergy or rash">
                        Skin Allergy / Rash
                      </option>
                      <option value="Skin infection">Skin Infection</option>
                      <option value="Hair and scalp concern">
                        Hair &amp; Scalp Concern
                      </option>
                      <option value="Other skin concern">
                        Other Skin Concern
                      </option>
                    </select>
                    {fieldErrors.concern && (
                      <div className="help-block with-errors">
                        {fieldErrors.concern}
                      </div>
                    )}
                  </div>
                </div>

                <div className="col-12">
                  <div className={styles.dermaFormGroup}>
                    <label htmlFor="derma-message">Message</label>
                    <textarea
                      id="derma-message"
                      name="message"
                      rows={4}
                      placeholder="Briefly describe your concern"
                      value={values.message}
                      onChange={(e) => setField("message", e.target.value)}
                    />
                    {fieldErrors.message && (
                      <div className="help-block with-errors">
                        {fieldErrors.message}
                      </div>
                    )}
                  </div>
                </div>

                <div className="col-12">
                  <button
                    type="submit"
                    className={styles.dermaInquiryBtn}
                    disabled={submitting}
                  >
                    {submitting ? "Submitting..." : "Submit Inquiry"}
                    <i
                      className="fa-solid fa-arrow-up-right-from-square"
                      aria-hidden="true"
                    />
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
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
