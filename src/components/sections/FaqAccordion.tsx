"use client";

import { useState } from "react";
import { FadeInUp } from "@/components/effects/FadeInUp";
import type { TreatmentFaqItem } from "@/data/services";
import styles from "./FaqAccordion.module.css";

interface FaqAccordionProps {
  items: TreatmentFaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string>(items[0]?.id ?? "");

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? "" : id));
  };

  return (
    <div className={styles.faqAccordion}>
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <FadeInUp
            key={item.id}
            delay={item.delay ?? 0}
            className={styles.accordionItem}
          >
            <h2 className={styles.accordionHeader}>
              <button
                type="button"
                className={`${styles.accordionButton} ${
                  isOpen ? styles.accordionButtonActive : ""
                }`}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${item.id}`}
                onClick={() => toggleItem(item.id)}
              >
                {item.question}
              </button>
            </h2>

            {isOpen && (
              <div
                id={`faq-panel-${item.id}`}
                className={styles.accordionBody}
              >
                <p>{item.answer}</p>
              </div>
            )}
          </FadeInUp>
        );
      })}
    </div>
  );
}
