"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { qaItems } from "@/lib/content";
import { GlassPanel } from "@/components/ui/glass-panel";
import { SectionShell } from "@/components/ui/section-shell";
import styles from "./qa-section.module.css";

export function QASection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <SectionShell
      label="For those who want to know more"
      title="Questions and Answers - "
      description=""
    >
      <div className={styles.stack}>
        {qaItems.map((item, index) => {
          const isOpen = openIndex === index;

          return (
            <GlassPanel key={item.question}>
              <div className={styles.item}>
                <button
                  className={styles.trigger}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`qa-panel-${index}`}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                >
                  <span>{item.question}</span>
                  <span className={`${styles.icon} ${isOpen ? styles.iconOpen : ""}`}>+</span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={`qa-panel-${index}`}
                      className={styles.answerWrap}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p className={styles.answer}>{item.answer}</p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            </GlassPanel>
          );
        })}
      </div>
    </SectionShell>
  );
}
