import Image from "next/image";
import { motion } from "motion/react";
import { GlassPanel } from "@/components/ui/glass-panel";
import { SectionShell } from "@/components/ui/section-shell";
import styles from "./portrait-section.module.css";

export function PortraitSection() {
  return (
    <SectionShell
      label="Portrait"
      title="A dedicated place for your image."
      description="This block is designed to hold a portrait or editorial photo without changing the rest of the layout."
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <GlassPanel elevated>
          <div className={styles.placeholder}>
            <div className={styles.frame}>
              <Image
                src="/images/portrait.png"
                alt="Portrait of Khang"
                fill
                className={styles.image}
              />
            </div>
          </div>
        </GlassPanel>
      </motion.div>
    </SectionShell>
  );
}