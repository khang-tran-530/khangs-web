"use client";

import { motion } from "motion/react";
import { CTAButton } from "@/components/ui/cta-button";
import { HeroScene } from "./hero-scene";
import styles from "./hero-section.module.css";

export function HeroSection() {
  return (
    <section className={styles.hero}>
      <div className={styles.inner}>
        <motion.div
          className={styles.copy}
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
        <p className={styles.eyebrow}>Software Engineer · Full Stack Developer · San Diego, CA</p>
        <h1 className={styles.title}>
          Building polished software products with strong frontend design and reliable backend engineering.
        </h1>
        <p className={styles.description}>
          I develop full-stack applications across React, interactive browser experiences, and backend systems,
          with a focus on performance, scalability, and clean user-centered design.
        </p>
          <div className={styles.actions}>
            <CTAButton href="#work">View work</CTAButton>
            <CTAButton href="/about" variant="secondary">
              About me
            </CTAButton>
          </div>
        </motion.div>
        <div className={styles.sceneWrap} aria-hidden="true">
          <HeroScene />
        </div>
      </div>
    </section>
  );
}
