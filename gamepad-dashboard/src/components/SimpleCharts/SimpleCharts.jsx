import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  ComposedChart,
  Area,
  AreaChart,
  ScatterChart,
  Scatter,
  Legend,
  ReferenceLine,
} from "recharts";
import styles from "./SimpleCharts.module.css";

// Enhanced Bar Chart with better comparison features
export const SimpleBarChart = ({
  data,
  color = "#6a6a6a",
  showComparison = false,
}) => {
  // Add statistical information
  const values = data.map((item) => item.value);
  const average = values.reduce((sum, val) => sum + val, 0) / values.length;
  const maxValue = Math.max(...values);

  return (
    <div className={styles.chartContainer}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{ top: 20, right: 30, left: 20, bottom: 40 }}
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
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "var(--surface-elevated)",
              border: "1px solid var(--border-light)",
              borderRadius: "var(--radius-lg)",
              boxShadow: "var(--shadow-xl)",
              fontSize: "0.875rem",
              padding: "12px",
              color: "var(--text-primary)",
            }}
            formatter={(value, name) => [
              `${value} ${name === "value" ? "units" : ""}`,
              name === "value" ? "Value" : name,
            ]}
            labelFormatter={(label) => `Controller: ${label}`}
          />
          {showComparison && (
            <ReferenceLine
              y={average}
              stroke="var(--accent-color)"
              strokeDasharray="4 4"
              label="Average"
            />
          )}
          <Bar
            dataKey="value"
            fill={color}
            radius={[4, 4, 0, 0]}
            className={styles.barChartBars}
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={entry.value === maxValue ? "var(--success-color)" : color}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

// Enhanced Pie Chart with better visualization
export const SimplePieChart = ({
  data,
  colors = [
    "var(--primary-color)",
    "var(--accent-color)",
    "var(--secondary-color)",
    "var(--success-color)",
    "var(--warning-color)",
    "var(--info-color)",
  ],
  showPercentage = true,
}) => {
  // Sort data by value for better visual hierarchy
  const sortedData = [...data].sort((a, b) => b.value - a.value);

  return (
    <div className={styles.chartContainer}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={sortedData}
            cx="50%"
            cy="50%"
            innerRadius={50}
            outerRadius={100}
            paddingAngle={3}
            dataKey="value"
            className={styles.pieChartSlice}
            label={({ name, value, percent }) =>
              showPercentage
                ? `${name}: ${(percent * 100).toFixed(1)}%`
                : `${name}: ${value}`
            }
            labelLine={false}
          >
            {sortedData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={colors[index % colors.length]}
                stroke="var(--surface-card)"
                strokeWidth={2}
              />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: "var(--surface-elevated)",
              border: "1px solid var(--border-light)",
              borderRadius: "var(--radius-lg)",
              boxShadow: "var(--shadow-xl)",
              fontSize: "0.875rem",
              padding: "12px",
              color: "var(--text-primary)",
            }}
            formatter={(value, name) => [`${value} controllers`, name]}
          />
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
  );
};

// New: Comparison Chart for Input Lag across different connection types
export const InputLagComparisonChart = ({ data }) => {
  return (
    <div className={styles.chartContainer}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
        >
          <CartesianGrid
            strokeDasharray="2 2"
            stroke="var(--border-light)"
            opacity={0.3}
          />
          <XAxis
            dataKey="name"
            tick={{ fontSize: 10, fill: "var(--text-secondary)" }}
            axisLine={{ stroke: "var(--border-medium)" }}
            angle={-45}
            textAnchor="end"
            height={80}
          />
          <YAxis
            tick={{ fontSize: 11, fill: "var(--text-secondary)" }}
            axisLine={{ stroke: "var(--border-medium)" }}
            label={{
              value: "Input Lag (ms)",
              angle: -90,
              position: "insideLeft",
            }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "var(--surface-elevated)",
              border: "1px solid var(--border-light)",
              borderRadius: "var(--radius-lg)",
              boxShadow: "var(--shadow-xl)",
              fontSize: "0.875rem",
              padding: "12px",
              color: "var(--text-primary)",
            }}
            formatter={(value, name) => [
              `${value}ms`,
              name === "wired"
                ? "Wired"
                : name === "dongle"
                ? "Dongle"
                : "Bluetooth",
            ]}
          />
          <Legend />
          <Bar dataKey="wired" fill="var(--success-color)" name="Wired" />
          <Bar dataKey="dongle" fill="var(--warning-color)" name="Dongle" />
          <Bar dataKey="bluetooth" fill="var(--info-color)" name="Bluetooth" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

// New: Polling Rate vs Input Lag Scatter Plot
export const PerformanceScatterChart = ({ data }) => {
  return (
    <div className={styles.chartContainer}>
      <ResponsiveContainer width="100%" height="100%">
        <ScatterChart
          data={data}
          margin={{ top: 20, right: 30, left: 40, bottom: 20 }}
        >
          <CartesianGrid
            strokeDasharray="2 2"
            stroke="var(--border-light)"
            opacity={0.3}
          />
          <XAxis
            type="number"
            dataKey="pollingRate"
            name="Polling Rate"
            unit="Hz"
            tick={{ fontSize: 11, fill: "var(--text-secondary)" }}
            label={{
              value: "Polling Rate (Hz)",
              position: "insideBottom",
              offset: -10,
            }}
          />
          <YAxis
            type="number"
            dataKey="inputLag"
            name="Input Lag"
            unit="ms"
            tick={{ fontSize: 11, fill: "var(--text-secondary)" }}
            label={{
              value: "Input Lag (ms)",
              angle: -90,
              position: "insideLeft",
            }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "var(--surface-elevated)",
              border: "1px solid var(--border-light)",
              borderRadius: "var(--radius-lg)",
              boxShadow: "var(--shadow-xl)",
              fontSize: "0.875rem",
              padding: "12px",
              color: "var(--text-primary)",
            }}
            formatter={(value, name) => [
              name === "pollingRate" ? `${value} Hz` : `${value} ms`,
              name === "pollingRate" ? "Polling Rate" : "Input Lag",
            ]}
            labelFormatter={(label) => `Controller: ${label}`}
          />
          <Scatter dataKey="pollingRate" fill="var(--accent-color)" />
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
};

// Enhanced Area Chart for trends
export const TrendAreaChart = ({
  data,
  dataKey = "value",
  color = "var(--primary-color)",
}) => {
  return (
    <div className={styles.chartContainer}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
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
          />
          <YAxis
            tick={{ fontSize: 11, fill: "var(--text-secondary)" }}
            axisLine={{ stroke: "var(--border-medium)" }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "var(--surface-elevated)",
              border: "1px solid var(--border-light)",
              borderRadius: "var(--radius-lg)",
              boxShadow: "var(--shadow-xl)",
              fontSize: "0.875rem",
              padding: "12px",
              color: "var(--text-primary)",
            }}
          />
          <Area
            type="monotone"
            dataKey={dataKey}
            stroke={color}
            fill={`${color}33`}
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

// Enhanced Line Chart with better comparison features
export const SimpleLineChart = ({
  data,
  color = "var(--accent-color)",
  showArea = false,
}) => {
  return (
    <div className={styles.chartContainer}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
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
          />
          <YAxis
            tick={{ fontSize: 11, fill: "var(--text-secondary)" }}
            axisLine={{ stroke: "var(--border-medium)" }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "var(--surface-elevated)",
              border: "1px solid var(--border-light)",
              borderRadius: "var(--radius-lg)",
              boxShadow: "var(--shadow-xl)",
              fontSize: "0.875rem",
              padding: "12px",
              color: "var(--text-primary)",
            }}
          />
          {showArea && (
            <Area
              type="monotone"
              dataKey="value"
              fill={`${color}33`}
              stroke="none"
            />
          )}
          <Line
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={3}
            dot={{ fill: color, strokeWidth: 2, r: 4 }}
            activeDot={{ r: 6, stroke: color, strokeWidth: 2 }}
            className={styles.lineChartLine}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

// New: Multi-metric comparison chart
export const MultiMetricChart = ({ data, metrics = [] }) => {
  const colors = [
    "var(--success-color)",
    "var(--warning-color)",
    "var(--info-color)",
    "var(--error-color)",
    "var(--accent-color)",
  ];

  return (
    <div className={styles.chartContainer}>
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart
          data={data}
          margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
        >
          <CartesianGrid
            strokeDasharray="2 2"
            stroke="var(--border-light)"
            opacity={0.3}
          />
          <XAxis
            dataKey="name"
            tick={{ fontSize: 10, fill: "var(--text-secondary)" }}
            axisLine={{ stroke: "var(--border-medium)" }}
            angle={-45}
            textAnchor="end"
            height={80}
          />
          <YAxis
            tick={{ fontSize: 11, fill: "var(--text-secondary)" }}
            axisLine={{ stroke: "var(--border-medium)" }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "var(--surface-elevated)",
              border: "1px solid var(--border-light)",
              borderRadius: "var(--radius-lg)",
              boxShadow: "var(--shadow-xl)",
              fontSize: "0.875rem",
              padding: "12px",
              color: "var(--text-primary)",
            }}
          />
          <Legend />
          {metrics.map((metric, index) => (
            <Bar
              key={metric.key}
              dataKey={metric.key}
              fill={colors[index % colors.length]}
              name={metric.name}
            />
          ))}
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
};
