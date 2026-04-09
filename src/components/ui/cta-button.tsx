import Link from "next/link";
import styles from "./cta-button.module.css";

type CTAButtonProps = {
  children: React.ReactNode;
  href: string;
  variant?: "primary" | "secondary" | "quiet";
};

export function CTAButton({ children, href, variant = "primary" }: CTAButtonProps) {
  const isExternal = href.startsWith("http") || href.startsWith("mailto:");

  if (isExternal) {
    return (
      <a className={`${styles.button} ${styles[variant]}`} href={href}>
        <span>{children}</span>
      </a>
    );
  }

  return (
    <Link className={`${styles.button} ${styles[variant]}`} href={href}>
      <span>{children}</span>
    </Link>
  );
}
