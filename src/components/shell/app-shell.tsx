import styles from "./app-shell.module.css";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.page}>
      <a className={styles.skipLink} href="#main-content">
        Skip to content
      </a>
      <div className={styles.aurora} aria-hidden="true" />
      <div className={styles.noise} aria-hidden="true" />
      {children}
    </div>
  );
}
