"use client";

import { projects } from "@/lib/content";
import { GlassPanel } from "@/components/ui/glass-panel";
import { SectionShell } from "@/components/ui/section-shell";
import styles from "./featured-projects-section.module.css";

export function FeaturedProjectsSection() {
  return (
    <SectionShell
      id="work"
      label=""
      title="Featured Projects -"
      description={""}
    >
      <div className={styles.list}>
        {projects.map((project, index) => (
          <article key={project.title} className={styles.item}>
            <GlassPanel elevated className={styles.panel}>
              <div className={styles.card}>
                <div className={styles.topRow}>
                  <p className={styles.role}>{project.date}</p>
                  <span className={styles.index}>0{index + 1}</span>
                </div>
                <h3 className={styles.title}>{project.title}</h3>
                <p className={styles.summary}>{project.summary}</p>
                <p className={styles.impact}>{project.impact}</p>
                <ul className={styles.tags}>
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
            </GlassPanel>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}
