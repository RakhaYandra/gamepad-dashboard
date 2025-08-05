import styles from "./PlatformStats.module.css";

export const PlatformStats = ({ data }) => {
  const platforms = [
    "PC",
    "Xbox S",
    "PS5",
    "Nintendo Switch",
    "Android",
    "iOs",
  ];

  const platformStats = platforms.map((platform) => {
    const supportCount = data.filter((item) => {
      const value = item[platform];
      return typeof value === "string" && value.toLowerCase() === "yes";
    }).length;

    return {
      name: platform,
      count: supportCount,
      percentage:
        data.length > 0
          ? ((supportCount / data.length) * 100).toFixed(1)
          : "0.0",
    };
  });

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Platform Compatibility</h3>
      <div className={styles.grid}>
        {platformStats.map((stat) => (
          <div key={stat.name} className={styles.statCard}>
            <div className={styles.platformName}>{stat.name}</div>
            <div className={styles.count}>{stat.count}</div>
            <div className={styles.percentage}>{stat.percentage}% support</div>
          </div>
        ))}
      </div>
    </div>
  );
};
