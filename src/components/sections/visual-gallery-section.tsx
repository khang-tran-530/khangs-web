"use client";

import Image from "next/image";
import { galleryItems } from "@/lib/content";
import { SectionShell } from "@/components/ui/section-shell";
import styles from "./visual-gallery-section.module.css";

export function VisualGallerySection() {
  return (
    <SectionShell
      label="A look into who I am"
      title="Beyond The Screen"
      description=""
    >
      <div className={styles.gallery}>
        {galleryItems.map((item, index) => (
          <article key={item.title} className={styles.card}>
            <div
              className={styles.media}
              style={{ ["--ratio" as string]: `${item.width} / ${item.height}` }}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className={styles.image}
                sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 33vw"
                priority={index < 2}
              />
              <div className={styles.overlay}>
                <span className={styles.mediaLabel}>{item.title}</span>
              </div>
            </div>
            <p className={styles.caption}>{item.caption}</p>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}
