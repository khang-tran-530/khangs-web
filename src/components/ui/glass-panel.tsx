import styles from "./glass-panel.module.css";

type GlassPanelProps = {
  children: React.ReactNode;
  className?: string;
  elevated?: boolean;
};

export function GlassPanel({ children, className = "", elevated = false }: GlassPanelProps) {
  return (
    <div className={`${styles.panel} ${elevated ? styles.elevated : ""} ${className}`}>
      {children}
    </div>
  );
}
