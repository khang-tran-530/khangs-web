"use client";

import { motion } from "motion/react";
import { experienceHighlights } from "@/lib/content";
import { GlassPanel } from "@/components/ui/glass-panel";
import { SectionShell } from "@/components/ui/section-shell";
import styles from "./experience-section.module.css";

export function ExperienceSection() {
  return (
    <SectionShell
      id="resume"
      label="Experience"
      title="Hands-on work across full stack development, teaching, and creative community-building."
      description="The common thread is practical execution: building systems that perform well, communicate clearly, and feel polished in use."
    >
      <div className={styles.grid}>
        {experienceHighlights.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <GlassPanel>
              <div className={styles.card}>
                <p className={styles.title}>{item.title}</p>
                <p className={styles.detail}>{item.detail}</p>
              </div>
            </GlassPanel>
          </motion.div>
        ))}
      </div>
    </SectionShell>
  );
}
