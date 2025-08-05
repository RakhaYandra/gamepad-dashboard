import styles from "./PlatformCompatibility.module.css";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie,
  Legend,
} from "recharts";

export const PlatformCompatibility = ({ data }) => {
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

    const percentage = data.length > 0 ? (supportCount / data.length) * 100 : 0;

    return {
      name: platform,
      count: supportCount,
      percentage: percentage.toFixed(1),
      total: data.length,
      compatibility:
        percentage >= 80
          ? "excellent"
          : percentage >= 60
          ? "good"
          : percentage >= 40
          ? "average"
          : "poor",
    };
  });

  // Sort by support count for better visualization
  const sortedStats = [...platformStats].sort((a, b) => b.count - a.count);

  const getCompatibilityColor = (compatibility) => {
    switch (compatibility) {
      case "excellent":
        return "#10b981"; // Green
      case "good":
        return "#3b82f6"; // Blue
      case "average":
        return "#f59e0b"; // Orange
      case "poor":
        return "#ef4444"; // Red
      default:
        return "#6366f1"; // Purple
    }
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className={styles.customTooltip}>
          <p className={styles.tooltipLabel}>{label}</p>
          <div className={styles.tooltipContent}>
            <div className={styles.metricRow}>
              <span className={styles.metricLabel}>Controllers:</span>
              <span className={styles.metricValue}>{data.count}</span>
            </div>
            <div className={styles.metricRow}>
              <span className={styles.metricLabel}>Percentage:</span>
              <span className={styles.metricValue}>{data.percentage}%</span>
            </div>
            <div className={styles.metricRow}>
              <span className={styles.metricLabel}>Compatibility:</span>
              <span
                className={`${styles.metricValue} ${
                  styles[`compatibility-${data.compatibility}`]
                }`}
              >
                {data.compatibility.charAt(0).toUpperCase() +
                  data.compatibility.slice(1)}
              </span>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  const maxCount = Math.max(...platformStats.map((stat) => stat.count));

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h3 className={styles.title}>Platform Compatibility Analysis</h3>
        <p className={styles.subtitle}>
          Comprehensive breakdown of controller support across gaming platforms
        </p>
      </div>

      <div className={styles.chartsGrid}>
        {/* Bar Chart for Platform Support */}
        <div className={styles.chartSection}>
          <h4 className={styles.chartTitle}>Support by Platform</h4>
          <div className={styles.chartContainer}>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={sortedStats}
                margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
              >
                <CartesianGrid
                  strokeDasharray="2 2"
                  stroke="var(--border-light)"
                  opacity={0.3}
                />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 11, fill: "var(--text-secondary)" }}
                  axisLine={{ stroke: "var(--border-medium)" }}
                  angle={-45}
                  textAnchor="end"
                  height={80}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: "var(--text-secondary)" }}
                  axisLine={{ stroke: "var(--border-medium)" }}
                  label={{
                    value: "Controllers Supported",
                    angle: -90,
                    position: "insideLeft",
                    style: {
                      textAnchor: "middle",
                      fill: "var(--text-secondary)",
                    },
                  }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                  {sortedStats.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={getCompatibilityColor(entry.compatibility)}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart for Overall Distribution */}
        <div className={styles.chartSection}>
          <h4 className={styles.chartTitle}>Platform Distribution</h4>
          <div className={styles.chartContainer}>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={sortedStats}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="count"
                  label={({ name, percentage }) => `${name}: ${percentage}%`}
                  labelLine={false}
                >
                  {sortedStats.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={getCompatibilityColor(entry.compatibility)}
                      stroke="var(--surface-card)"
                      strokeWidth={2}
                    />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  verticalAlign="bottom"
                  height={36}
                  wrapperStyle={{
                    paddingTop: "20px",
                    fontSize: "12px",
                    color: "var(--text-secondary)",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className={styles.statsGrid}>
        {platformStats.map((stat) => (
          <div key={stat.name} className={styles.statCard}>
            <div className={styles.platformHeader}>
              <h4 className={styles.platformName}>{stat.name}</h4>
              <span
                className={`${styles.compatibilityBadge} ${
                  styles[`badge-${stat.compatibility}`]
                }`}
              >
                {stat.compatibility}
              </span>
            </div>
            <div className={styles.countDisplay}>
              <span className={styles.count}>{stat.count}</span>
              <span className={styles.countLabel}>
                / {stat.total} controllers
              </span>
            </div>
            <div className={styles.percentageDisplay}>
              <span className={styles.percentage}>{stat.percentage}%</span>
              <span className={styles.percentageLabel}>support rate</span>
            </div>
            <div className={styles.progressBar}>
              <div
                className={styles.progressFill}
                style={{
                  width: `${stat.percentage}%`,
                  backgroundColor: getCompatibilityColor(stat.compatibility),
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
