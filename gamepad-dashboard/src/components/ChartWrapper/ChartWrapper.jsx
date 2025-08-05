import styles from "./ChartWrapper.module.css";

export const ChartWrapper = ({ children, title, subtitle, className = "" }) => {
  return (
    <div className={`${styles.chartWrapper} ${className}`}>
      <div className={styles.chartHeader}>
        <div className={styles.chartTitleSection}>
          <h3 className={styles.chartTitle}>{title}</h3>
          {subtitle && <p className={styles.chartSubtitle}>{subtitle}</p>}
        </div>
      </div>
      <div className={styles.chartContent}>{children}</div>
    </div>
  );
};

export const ChartGrid = ({ children, className = "" }) => {
  return <div className={`${styles.chartGrid} ${className}`}>{children}</div>;
};
