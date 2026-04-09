"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { aboutDescription } from "@/lib/content";
import { CTAButton } from "@/components/ui/cta-button";
import { GlassPanel } from "@/components/ui/glass-panel";
import styles from "./about-hero-section.module.css";

export function AboutHeroSection() {
  return (
    <section className={styles.section}>
      <motion.div
        className={styles.inner}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className={styles.textColumn}>
          <p className={styles.eyebrow}>Nice to Meet you</p>
          <h1 className={styles.title}>Hi! I'm Khang</h1>
          <div className={styles.copy}>
            {aboutDescription.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <GlassPanel elevated className={styles.portraitPanel}>
          <div className={styles.portraitFrame}>
            <Image
              src="/images/portrait.png"
              alt="Portrait of Khang Tran"
              fill
              priority
              sizes="(max-width: 640px) min(100vw - 1.25rem, 22rem), 26rem"
              className={styles.portraitImage}
            />
          </div>
        </GlassPanel>
      </motion.div>
    </section>
  );
}
