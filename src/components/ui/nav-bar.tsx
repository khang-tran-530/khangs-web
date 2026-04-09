"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { navItems } from "@/lib/content";
import styles from "./nav-bar.module.css";

export function NavBar() {
  const pathname = usePathname();

  return (
    <motion.header
      className={styles.header}
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className={styles.inner}>
        <Link className={styles.brand} href="/">
          <span className={styles.brandText}>Khang Tran</span>
        </Link>
        <nav aria-label="Primary">
          <ul className={styles.navList}>
            {navItems.map((item) => (
              <li key={item.href}>
                {item.href.startsWith("http") ? (
                  <a
                    className={styles.navLink}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    className={`${styles.navLink} ${pathname === "/about" && item.href === "/about" ? styles.navLinkActive : ""}`}
                    href={item.href}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </motion.header>
  );
}
