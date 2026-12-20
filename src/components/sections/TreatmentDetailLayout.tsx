import Image from "next/image";
import Link from "next/link";
import { FadeInUp } from "@/components/effects/FadeInUp";
import { RevealImage } from "@/components/effects/RevealImage";
import { RevealText } from "@/components/effects/RevealText";
import { PageHeader } from "@/components/layout/PageHeader";
import { TREATMENT_LINKS } from "@/data/site";
import type { TreatmentPageData } from "@/data/services";
import { FaqAccordion } from "./FaqAccordion";
import { TreatmentInquirySection } from "./TreatmentInquirySection";
import styles from "./TreatmentDetailLayout.module.css";

interface TreatmentDetailLayoutProps {
  data: TreatmentPageData;
}

export function TreatmentDetailLayout({ data }: TreatmentDetailLayoutProps) {
  return (
    <>
      <PageHeader
        title={data.bannerTitle}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: data.breadcrumbCurrent },
        ]}
      />

      <div className={styles.pageServiceSingle}>
        <div className="container">
          <div className="row">
            <div className="col-lg-4">
              <div className={styles.pageSingleSidebar}>
                <FadeInUp className={styles.categoryList}>
                  <h3>Our Treatments</h3>
                  <ul>
                    {TREATMENT_LINKS.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className={
                            item.href === `/${data.slug}`
                              ? styles.activeLink
                              : undefined
                          }
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </FadeInUp>

                <FadeInUp delay={0.25} className={styles.sidebarCtaBox}>
                  <div className={styles.sidebarCtaImage}>
                    <figure className="image-anime">
                      <Image
                        src={data.sidebarImage}
                        alt={data.sidebarImageAlt}
                        width={420}
                        height={512}
                      />
                    </figure>
                  </div>

                  <div className={styles.sidebarCtaItem}>
                    <div className={styles.iconBox}>
                      <Image
                        src="/images/icon-open-hour.svg"
                        alt="Clinic Hours"
                        width={40}
                        height={40}
                      />
                    </div>

                    <div className={styles.sidebarCtaContent}>
                      <h3>Clinic Hours</h3>
                      <p>{data.clinicHours[0]}</p>
                      <p>{data.clinicHours[1]}</p>
                    </div>
                  </div>
                </FadeInUp>
              </div>
            </div>

            {data.hasBodyContent && (
              <div className="col-lg-8">
                <div>
                  {data.heroImage && (
                    <div className={styles.pageSingleImage}>
                      <RevealImage className="image-anime">
                        <Image
                          src={data.heroImage}
                          alt={data.heroImageAlt ?? data.bannerTitle}
                          width={840}
                          height={502}
                        />
                      </RevealImage>
                    </div>
                  )}

                  <div className={styles.serviceEntry}>
                    {data.introParagraphs?.map((paragraph, index) => (
                      <FadeInUp key={index} delay={index * 0.2}>
                        <p>{paragraph}</p>
                      </FadeInUp>
                    ))}

                    {data.highlightsTitle && (
                      <div className={styles.serviceEnhanceBox}>
                        <RevealText text={data.highlightsTitle} as="h2" />

                        {data.highlightsSubtitle && (
                          <FadeInUp delay={0.2}>
                            <p>{data.highlightsSubtitle}</p>
                          </FadeInUp>
                        )}

                        {data.highlights && (
                          <div className={styles.serviceEnhanceItemList}>
                            {data.highlights.map((item) => (
                              <FadeInUp
                                key={item.id}
                                delay={item.delay ?? 0}
                                className={styles.serviceEnhanceItem}
                              >
                                <div className={styles.iconBox}>
                                  <Image
                                    src={item.icon}
                                    alt={item.title}
                                    width={34}
                                    height={34}
                                  />
                                </div>
                                <div className={styles.serviceEnhanceItemContent}>
                                  <h3>{item.title}</h3>
                                  <p>{item.description}</p>
                                </div>
                              </FadeInUp>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {data.secondaryImage && (
                      <div className={styles.serviceEntryVideoImage}>
                        <div className={styles.serviceEntryImage}>
                          <RevealImage className="image-anime">
                            <Image
                              src={data.secondaryImage}
                              alt={data.secondaryImageAlt ?? data.bannerTitle}
                              width={840}
                              height={384}
                            />
                          </RevealImage>
                        </div>
                      </div>
                    )}

                    {data.postImageParagraph && (
                      <FadeInUp delay={0.2}>
                        <p>{data.postImageParagraph}</p>
                      </FadeInUp>
                    )}

                    {data.journeyTitle && (
                      <div className={styles.serviceAchieveBox}>
                        <RevealText text={data.journeyTitle} as="h2" />

                        {data.journeySubtitle && (
                          <FadeInUp delay={0.2}>
                            <p>{data.journeySubtitle}</p>
                          </FadeInUp>
                        )}

                        {data.journeySteps && (
                          <div className={styles.serviceAchieveList}>
                            {data.journeySteps.map((step) => (
                              <FadeInUp
                                key={step.id}
                                delay={step.delay ?? 0}
                                className={styles.howWorkStepItem}
                              >
                                <div className={styles.iconBox}>
                                  <Image
                                    src={step.icon}
                                    alt={step.title}
                                    width={34}
                                    height={34}
                                  />
                                </div>
                                <div className={styles.howWorkStepContent}>
                                  <h3>{step.title}</h3>
                                  <p>{step.description}</p>
                                </div>
                              </FadeInUp>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {data.faqs && data.faqs.length > 0 && (
                    <div className={styles.pageSingleFaqs}>
                      <div className="section-title">
                        <RevealText
                          text={data.faqTitle ?? "Frequently Asked Questions"}
                          as="h2"
                        />
                      </div>

                      <FaqAccordion items={data.faqs} />
                    </div>
                  )}

                  {data.inlineInquiryCta && (
                    <div className={styles.serviceAchieveBox}>
                      <RevealText text={data.inlineInquiryCta.title} as="h2" />
                      <FadeInUp>
                        <p>{data.inlineInquiryCta.description}</p>
                      </FadeInUp>
                      <FadeInUp delay={0.2} className={styles.inlineInquiryBtn}>
                        <Link
                          href={data.inlineInquiryCta.href}
                          className="btn-default"
                        >
                          {data.inlineInquiryCta.buttonText}
                        </Link>
                      </FadeInUp>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <TreatmentInquirySection treatmentPage={data.slug} />
    </>
  );
}
