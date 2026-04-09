import styles from "./section-shell.module.css";

type SectionShellProps = {
  id?: string;
  label: string;
  title: string;
  description?: React.ReactNode;
  children: React.ReactNode;
};

export function SectionShell({ id, label, title, description, children }: SectionShellProps) {
  return (
    <section className={styles.section} id={id}>
      <div className={styles.header}>
        <p className={styles.label}>{label}</p>
        <h2 className={styles.title}>{title}</h2>
        {description ? <p className={styles.description}>{description}</p> : null}
      </div>
      {children}
    </section>
  );
}
