import styles from "./Section.module.css";

export const Section = ({ children, className = "" }) => {
  return (
    <section className={`${styles.section} ${className}`}>{children}</section>
  );
};

export const SectionHeader = ({ title, subtitle, actions }) => {
  return (
    <div className={styles.sectionHeader}>
      <div className={styles.sectionHeaderWrapper}>
        <div className={styles.sectionTitleGroup}>
          <h2 className={styles.sectionTitle}>{title}</h2>
          {subtitle && <p className={styles.sectionSubtitle}>{subtitle}</p>}
        </div>
        {actions && <div className={styles.sectionActions}>{actions}</div>}
      </div>
    </div>
  );
};

export const SectionContent = ({
  children,
  className = "",
  variant = "default",
}) => {
  const contentClasses = [
    styles.sectionContent,
    variant === "padded" && styles.sectionContentPadded,
    variant === "compact" && styles.sectionContentCompact,
    variant === "enhanced" && styles.sectionContentEnhanced,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return <div className={contentClasses}>{children}</div>;
};
