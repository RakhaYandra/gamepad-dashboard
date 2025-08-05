import styles from "./StatCard.module.css";

export const StatCard = ({
  title,
  value,
  icon: Icon,
  trend,
  className = "",
  subtitle,
  progress,
}) => {
  return (
    <div className={`${styles["stat-card"]} ${className}`}>
      <div className={styles["stat-card-content"]}>
        <div className={styles["stat-card-info"]}>
          <p className={styles["stat-card-title"]}>{title}</p>
          <p className={styles["stat-card-value"]}>{value}</p>
          {subtitle && (
            <p className={styles["stat-card-subtitle"]}>{subtitle}</p>
          )}
          {progress !== undefined && (
            <div className={styles["stat-card-progress"]}>
              <div
                className={styles["stat-card-progress-fill"]}
                style={{ width: `${Math.min(Math.max(progress, 0), 100)}%` }}
              />
            </div>
          )}
          {trend && (
            <div className={styles["stat-card-trend"]}>
              <span
                className={
                  trend.isPositive
                    ? styles["stat-card-trend-positive"]
                    : styles["stat-card-trend-negative"]
                }
              >
                {trend.value}
              </span>
            </div>
          )}
        </div>
        <div className={styles["stat-card-icon-wrapper"]}>
          <Icon className={styles["stat-card-icon"]} />
        </div>
      </div>
    </div>
  );
};

export const StatGroup = ({ children, title, className = "" }) => {
  return (
    <div className={`${styles["stat-group"]} ${className}`}>
      {title && <h3 className={styles["stat-group-title"]}>{title}</h3>}
      <div className={styles["stat-group-grid"]}>{children}</div>
    </div>
  );
};
