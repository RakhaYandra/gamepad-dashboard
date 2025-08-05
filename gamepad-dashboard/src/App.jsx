import { useState, useEffect } from "react";
import { Gamepad2, Zap, Settings, Globe } from "lucide-react";
import rawGamepadData from "./gamepad_data.json";
import styles from "./App.module.css";

// Layout Components
import {
  Section,
  SectionHeader,
  SectionContent,
} from "./components/Section/Section";
import { Grid, GridItem } from "./components/Grid/Grid";

// UI Components
import { StatCard, StatGroup } from "./components/StatCard/StatCard";
import {
  ChartWrapper,
  ChartGrid,
} from "./components/ChartWrapper/ChartWrapper";
import {
  SimpleBarChart,
  SimplePieChart,
  SimpleLineChart,
  InputLagComparisonChart,
  TrendAreaChart,
  PerformanceScatterChart,
  MultiMetricChart,
} from "./components/SimpleCharts/SimpleCharts";

// Feature Components
import { SimpleFilterPanel } from "./components/SimpleFilterPanel/SimpleFilterPanel";
import { ControllerTable } from "./components/ControllerTable/ControllerTable";
import { PlatformStats } from "./components/PlatformStats/PlatformStats";
import { PlatformCompatibility } from "./components/PlatformCompatibility/PlatformCompatibility";
import { DataSummary } from "./components/DataSummary";

// Utils and Data
import { processGamepadData, getUniqueValues } from "./utils/dataProcessing";
import gamepadDataRaw from "./gamepad_data.json";

function App() {
  const [rawGamepadData, setRawGamepadData] = useState([]);
  const [processedData, setProcessedData] = useState(null);
  const [filteredData, setFilteredData] = useState([]);
  const [filters, setFilters] = useState({
    platform: "all",
    layout: "all",
    hallEffectJoystick: "all",
    hallEffectTrigger: "all",
    gyroscope: "all",
    pollingRateMin: 0,
    pollingRateMax: 9000,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [dataStats, setDataStats] = useState({
    totalControllers: 0,
    filteredCount: 0,
    platforms: 0,
    layouts: 0,
  });

  // Load and process data
  useEffect(() => {
    try {
      setIsLoading(true);
      // Set raw data for filtering
      setRawGamepadData(gamepadDataRaw);

      // Process data for charts and stats
      const processed = processGamepadData(gamepadDataRaw);
      setProcessedData(processed);

      // Set initial filtered data to raw data
      setFilteredData(gamepadDataRaw);

      // Calculate initial stats
      const uniquePlatforms = [
        "PS5",
        "Xbox S",
        "PC",
        "Nintendo Switch",
        "Android",
        "iOs",
      ];
      const platformCount = uniquePlatforms.filter((platform) =>
        gamepadDataRaw.some((item) => item[platform] === "Yes")
      ).length;

      setDataStats({
        totalControllers: gamepadDataRaw.length,
        filteredCount: gamepadDataRaw.length,
        platforms: platformCount,
        layouts: getUniqueValues(gamepadDataRaw, "Layout").length,
      });

      setIsLoading(false);
    } catch (error) {
      console.error("Error loading data:", error);
      setIsLoading(false);
    }
  }, []);

  // Apply filters to raw data
  useEffect(() => {
    if (!rawGamepadData.length) return;

    try {
      let filtered = [...rawGamepadData];

      // Platform filter
      if (filters.platform !== "all") {
        filtered = filtered.filter((item) => {
          const platformValue = item[filters.platform];
          return (
            typeof platformValue === "string" &&
            platformValue.toLowerCase() === "yes"
          );
        });
      }

      // Layout filter
      if (filters.layout !== "all") {
        filtered = filtered.filter((item) => item.Layout === filters.layout);
      }

      // Hall Effect Joystick filter
      if (filters.hallEffectJoystick !== "all") {
        const hasHallEffect = filters.hallEffectJoystick === "yes";
        filtered = filtered.filter((item) => {
          const value = item["Hall Effect Joystick"];
          return hasHallEffect
            ? typeof value === "string" && value.toLowerCase() === "yes"
            : !(typeof value === "string" && value.toLowerCase() === "yes");
        });
      }

      // Hall Effect Trigger filter
      if (filters.hallEffectTrigger !== "all") {
        const hasHallEffect = filters.hallEffectTrigger === "yes";
        filtered = filtered.filter((item) => {
          const value = item["Hall Effect Trigger"];
          return hasHallEffect
            ? typeof value === "string" && value.toLowerCase() === "yes"
            : !(typeof value === "string" && value.toLowerCase() === "yes");
        });
      }

      // Gyroscope filter
      if (filters.gyroscope !== "all") {
        const hasGyroscope = filters.gyroscope === "yes";
        filtered = filtered.filter((item) => {
          const value = item["Gyroscope"];
          return hasGyroscope
            ? typeof value === "string" && value.toLowerCase() === "yes"
            : !(typeof value === "string" && value.toLowerCase() === "yes");
        });
      }

      // Polling rate filter
      filtered = filtered.filter((item) => {
        const pollingRate = item["Maximum Polling Rate [Hz]"];
        const rate =
          typeof pollingRate === "number"
            ? pollingRate
            : parseInt(pollingRate) || 0;
        return rate >= filters.pollingRateMin && rate <= filters.pollingRateMax;
      });

      setFilteredData(filtered);

      // Update stats with platform calculation for filtered data
      const activePlatforms = [
        "PS5",
        "Xbox S",
        "PC",
        "Nintendo Switch",
        "Android",
        "iOs",
      ].filter((platform) =>
        filtered.some(
          (item) =>
            typeof item[platform] === "string" &&
            item[platform].toLowerCase() === "yes"
        )
      ).length;

      setDataStats((prev) => ({
        ...prev,
        filteredCount: filtered.length,
        platforms: activePlatforms,
        layouts: getUniqueValues(filtered, "Layout").length,
      }));
    } catch (error) {
      console.error("Error filtering data:", error);
      setFilteredData([]);
    }
  }, [rawGamepadData, filters]);

  // Calculate advanced statistics with error handling
  const averagePollingRate = (() => {
    try {
      if (dataStats.filteredCount === 0) return 0;

      const totalRate = filteredData.reduce((sum, item) => {
        const rate = item["Maximum Polling Rate [Hz]"];
        const numericRate =
          typeof rate === "number" ? rate : parseInt(rate) || 0;
        return sum + (numericRate > 0 && numericRate <= 8000 ? numericRate : 0); // Cap at reasonable max
      }, 0);

      return Math.round(totalRate / dataStats.filteredCount);
    } catch (error) {
      console.warn("Error calculating average polling rate:", error);
      return 0;
    }
  })();

  const hallEffectCount = (() => {
    try {
      return filteredData.filter((item) => {
        const joystick = item["Hall Effect Joystick"];
        const trigger = item["Hall Effect Trigger"];
        return (
          (typeof joystick === "string" && joystick.toLowerCase() === "yes") ||
          (typeof trigger === "string" && trigger.toLowerCase() === "yes")
        );
      }).length;
    } catch (error) {
      console.warn("Error calculating hall effect count:", error);
      return 0;
    }
  })();

  // Additional calculated metrics with error handling
  const averageInputLag = (() => {
    try {
      const wiredLags = filteredData
        .map((item) => {
          const lag = item["Input Lag Wired    [ms]"];
          return typeof lag === "number" ? lag : parseFloat(lag) || 0;
        })
        .filter((lag) => lag > 0 && lag < 1000); // Filter out unrealistic values

      return wiredLags.length > 0
        ? Math.round(
            (wiredLags.reduce((sum, lag) => sum + lag, 0) / wiredLags.length) *
              10
          ) / 10
        : 0;
    } catch (error) {
      console.warn("Error calculating average input lag:", error);
      return 0;
    }
  })();

  const averagePrice = (() => {
    try {
      const prices = filteredData
        .map((item) => {
          const price = item["Price [USD]"];
          return typeof price === "number" ? price : parseFloat(price) || 0;
        })
        .filter((price) => price > 0 && price < 10000); // Filter out unrealistic prices

      return prices.length > 0
        ? Math.round(
            prices.reduce((sum, price) => sum + price, 0) / prices.length
          )
        : 0;
    } catch (error) {
      console.warn("Error calculating average price:", error);
      return 0;
    }
  })();

  const wirelessCapableCount = (() => {
    try {
      return filteredData.filter((item) => {
        const bluetooth = parseFloat(item["Input Lag Bluetooth [ms]"]) || 0;
        const dongle = parseFloat(item["Input Lag Dongle [ms]"]) || 0;
        return bluetooth > 0 || dongle > 0;
      }).length;
    } catch (error) {
      console.warn("Error calculating wireless capable count:", error);
      return 0;
    }
  })();

  const performanceStats = {
    proGaming: filteredData.filter(
      (item) => (item["Maximum Polling Rate [Hz]"] || 0) >= 1000
    ).length,
    competitive: filteredData.filter((item) => {
      const rate = item["Maximum Polling Rate [Hz]"] || 0;
      return rate >= 500 && rate < 1000;
    }).length,
    casual: filteredData.filter(
      (item) => (item["Maximum Polling Rate [Hz]"] || 0) < 500
    ).length,
  };

  // Prepare enhanced chart data
  const layoutData = filteredData.reduce((acc, item) => {
    const layout = item.Layout || "Unknown";
    acc[layout] = (acc[layout] || 0) + 1;
    return acc;
  }, {});

  const chartData = Object.entries(layoutData).map(([name, value]) => ({
    name,
    value,
  }));

  // Use processed data for polling rate chart
  const pollingChartData = processedData?.pollingRate || [];

  // Enhanced Input Lag Comparison Data
  const inputLagData = filteredData
    .filter(
      (item) =>
        parseFloat(item["Input Lag Wired    [ms]"]) > 0 ||
        parseFloat(item["Input Lag Dongle [ms]"]) > 0 ||
        parseFloat(item["Input Lag Bluetooth [ms]"]) > 0
    )
    .slice(0, 10) // Top 10 for better visualization
    .map((item) => ({
      name: item.Name.substring(0, 15) + (item.Name.length > 15 ? "..." : ""),
      wired: parseFloat(item["Input Lag Wired    [ms]"]) || 0,
      dongle: parseFloat(item["Input Lag Dongle [ms]"]) || 0,
      bluetooth: parseFloat(item["Input Lag Bluetooth [ms]"]) || 0,
    }));

  // Performance Scatter Data (Polling Rate vs Input Lag)
  const performanceData = filteredData
    .filter(
      (item) =>
        item["Maximum Polling Rate [Hz]"] > 0 &&
        parseFloat(item["Input Lag Wired    [ms]"]) > 0
    )
    .map((item) => ({
      name: item.Name,
      pollingRate: item["Maximum Polling Rate [Hz]"],
      inputLag: parseFloat(item["Input Lag Wired    [ms]"]) || 0,
    }));

  // Feature comparison data
  const featureData = [
    {
      name: "Hall Effect\nJoystick",
      count: filteredData.filter(
        (item) => item["Hall Effect Joystick"] === "Yes"
      ).length,
    },
    {
      name: "Hall Effect\nTrigger",
      count: filteredData.filter(
        (item) => item["Hall Effect Trigger"] === "Yes"
      ).length,
    },
    {
      name: "Gyroscope",
      count: filteredData.filter((item) => item.Gyroscope === "Yes").length,
    },
    {
      name: "Audio Jack",
      count: filteredData.filter((item) => item["Audio Jack"] === "Yes").length,
    },
  ];

  if (isLoading) {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.loadingSpinner}></div>
        <p>Loading gamepad data...</p>
      </div>
    );
  }

  return (
    <div className={styles.app}>
      {/* Enhanced Header with Interactive Elements */}
      <header className={styles.header}>
        <div className={styles.container}>
          <div className={styles.headerContent}>
            <div className={styles.headerIconContainer}>
              <Gamepad2 className={styles.headerIcon} />
              <div className={styles.iconGlow}></div>
            </div>
            <div className={styles.headerText}>
              <h1 className={styles.headerTitle}>
                <span className={styles.titleGradient}>Gamepad</span> Dashboard
              </h1>
              <p className={styles.headerSubtitle}>
                Comprehensive controller compatibility and performance analytics
                platform
              </p>
              <div className={styles.headerMeta}>
                <div className={styles.metaBadge}>
                  <span className={styles.metaIcon}>📊</span>
                  <span>{dataStats.totalControllers} controllers</span>
                </div>
                <div className={styles.metaBadge}>
                  <span className={styles.metaIcon}>🔄</span>
                  <span>Live Data</span>
                </div>
                <div className={styles.metaBadge}>
                  <span className={styles.metaIcon}>🎮</span>
                  <span>{dataStats.platforms} Platforms</span>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Quick Stats */}
          <div className={styles.quickStatsContainer}>
            <div className={styles.quickStatsGrid}>
              <div className={styles.quickStat}>
                <div className={styles.quickStatIcon}>
                  <Gamepad2 />
                </div>
                <div className={styles.quickStatContent}>
                  <span className={styles.quickStatValue}>
                    {dataStats.totalControllers}
                  </span>
                  <span className={styles.quickStatLabel}>
                    Total Controllers
                  </span>
                </div>
              </div>
              <div className={styles.quickStat}>
                <div className={styles.quickStatIcon}>
                  <Settings />
                </div>
                <div className={styles.quickStatContent}>
                  <span className={styles.quickStatValue}>
                    {dataStats.filteredCount}
                  </span>
                  <span className={styles.quickStatLabel}>Active Results</span>
                </div>
              </div>
              <div className={styles.quickStat}>
                <div className={styles.quickStatIcon}>
                  <Zap />
                </div>
                <div className={styles.quickStatContent}>
                  <span className={styles.quickStatValue}>
                    {averagePollingRate}Hz
                  </span>
                  <span className={styles.quickStatLabel}>Avg Polling</span>
                </div>
              </div>
              <div className={styles.quickStat}>
                <div className={styles.quickStatIcon}>
                  <Globe />
                </div>
                <div className={styles.quickStatContent}>
                  <span className={styles.quickStatValue}>
                    {hallEffectCount}
                  </span>
                  <span className={styles.quickStatLabel}>Hall Effect</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Enhanced Main Content */}
      <main className={styles.mainContent}>
        <div className={styles.container}>
          {/* Interactive Filters Section */}
          <section className={`${styles.section} ${styles.filtersSection}`}>
            <div className={`${styles.sectionCard} ${styles.fadeIn}`}>
              <SectionHeader
                title="🎛️ Smart Filter Controls"
                subtitle="Refine your search criteria to find controllers that match your specific requirements"
              />
              <SectionContent>
                <div className={styles.filtersLayout}>
                  <div className={styles.filtersPanel}>
                    <SimpleFilterPanel
                      filters={filters}
                      onFiltersChange={setFilters}
                      data={rawGamepadData}
                    />
                  </div>
                  <div className={styles.dataSummaryPanel}>
                    <DataSummary data={filteredData} />
                  </div>
                </div>
              </SectionContent>
            </div>
          </section>

          {/* Performance Insights Section */}
          <section className={`${styles.section} ${styles.statsSection}`}>
            <div className={`${styles.sectionCard} ${styles.slideInLeft}`}>
              <SectionHeader
                title="📊 Quick Stats"
                subtitle="Key metrics from your filtered results"
              />
              <SectionContent>
                {/* Main Stats Grid */}
                <div className={styles.statsGrid}>
                  <StatCard
                    title="Controllers Found"
                    value={dataStats.filteredCount.toLocaleString()}
                    icon={Gamepad2}
                    subtitle={`From ${dataStats.totalControllers.toLocaleString()} total`}
                    progress={
                      (dataStats.filteredCount / dataStats.totalControllers) *
                      100
                    }
                  />
                  <StatCard
                    title="Avg Polling Rate"
                    value={`${averagePollingRate.toLocaleString()} Hz`}
                    icon={Zap}
                    subtitle={
                      averagePollingRate >= 1000
                        ? "Pro Gaming"
                        : averagePollingRate >= 500
                        ? "Competitive"
                        : "Casual Gaming"
                    }
                    progress={Math.min((averagePollingRate / 2000) * 100, 100)}
                  />
                  <StatCard
                    title="Hall Effect"
                    value={hallEffectCount.toLocaleString()}
                    icon={Settings}
                    subtitle={`${
                      dataStats.filteredCount > 0
                        ? (
                            (hallEffectCount / dataStats.filteredCount) *
                            100
                          ).toFixed(0)
                        : 0
                    }% premium`}
                    progress={
                      (hallEffectCount / Math.max(dataStats.filteredCount, 1)) *
                      100
                    }
                  />
                  <StatCard
                    title="Avg Price"
                    value={`$${averagePrice}`}
                    icon={Globe}
                    subtitle={
                      averagePrice < 50
                        ? "Budget friendly"
                        : averagePrice < 100
                        ? "Mid range"
                        : "Premium"
                    }
                    progress={Math.min((averagePrice / 200) * 100, 100)}
                  />
                </div>

                {/* Enhanced Summary Section */}
                <div className={styles.summarySection}>
                  <div className={styles.summaryCard}>
                    <div className={styles.summaryHeader}>
                      <div className={styles.summaryIcon}>🎮</div>
                      <h3 className={styles.summaryTitle}>Quick Summary</h3>
                    </div>
                    <div className={styles.summaryContent}>
                      <div className={styles.summaryGrid}>
                        <div className={styles.summaryItem}>
                          <span className={styles.summaryLabel}>Best for</span>
                          <span className={styles.summaryValue}>
                            {averagePollingRate >= 1000
                              ? "Competitive esports"
                              : averagePollingRate >= 500
                              ? "Gaming enthusiasts"
                              : "Casual gaming"}
                          </span>
                        </div>
                        <div className={styles.summaryItem}>
                          <span className={styles.summaryLabel}>Platforms</span>
                          <span className={styles.summaryValue}>
                            {dataStats.platforms}/6 supported
                          </span>
                        </div>
                        <div className={styles.summaryItem}>
                          <span className={styles.summaryLabel}>Wireless</span>
                          <span className={styles.summaryValue}>
                            {wirelessCapableCount} controllers
                          </span>
                        </div>
                        <div className={styles.summaryItem}>
                          <span className={styles.summaryLabel}>Quality</span>
                          <span className={styles.summaryValue}>
                            {hallEffectCount > 0
                              ? "Premium features"
                              : "Standard"}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </SectionContent>
            </div>
          </section>

          {/* Visual Analysis Section */}
          <section className={`${styles.section} ${styles.chartsSection}`}>
            <div className={`${styles.sectionCard} ${styles.slideInRight}`}>
              <SectionHeader
                title="� Visual Data Analysis"
                subtitle="See your filtered results in easy-to-understand charts and graphs"
              />
              <SectionContent>
                {/* Charts Overview */}
                <div className={styles.chartsOverview}>
                  <div className={styles.overviewCard}>
                    <div className={styles.overviewIcon}>📊</div>
                    <div className={styles.overviewContent}>
                      <h4>What you'll see here:</h4>
                      <ul>
                        <li>🎮 Which controller types are most common</li>
                        <li>⚡ How fast your controllers respond</li>
                        <li>🔧 What premium features are available</li>
                        <li>📈 Performance comparisons between models</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Charts Layout Container - Grid Style */}
                <div className={styles.chartsGridLayout}>
                  {/* Controller Types Chart */}
                  <div className={styles.chartItem}>
                    <ChartWrapper
                      title="🎮 Controller Types"
                      subtitle={`Showing ${chartData.length} different layout types from your ${dataStats.filteredCount} controllers`}
                    >
                      <SimpleBarChart
                        data={chartData}
                        showComparison={true}
                        color="var(--accent-color)"
                      />
                      <div className={styles.chartExplanation}>
                        <p>
                          <strong>Most popular:</strong>{" "}
                          {chartData.sort((a, b) => b.value - a.value)[0]
                            ?.name || "None"}
                          {chartData.length > 0 &&
                            ` (${
                              chartData.sort((a, b) => b.value - a.value)[0]
                                ?.value || 0
                            } controllers)`}
                        </p>
                      </div>
                    </ChartWrapper>
                  </div>

                  {/* Premium Features Chart */}
                  <div className={styles.chartItem}>
                    <ChartWrapper
                      title="🔧 Premium Features"
                      subtitle={`Advanced features found in your ${dataStats.filteredCount} filtered controllers`}
                    >
                      <SimplePieChart
                        data={featureData}
                        showPercentage={true}
                      />
                      <div className={styles.chartExplanation}>
                        <p>
                          <strong>Best feature:</strong>{" "}
                          {featureData
                            .sort((a, b) => b.count - a.count)[0]
                            ?.name?.replace("\n", " ") || "None"}
                          {featureData.length > 0 &&
                            ` (${
                              featureData.sort((a, b) => b.count - a.count)[0]
                                ?.count || 0
                            } controllers)`}
                        </p>
                      </div>
                    </ChartWrapper>
                  </div>

                  {/* Speed Comparison Chart */}
                  <div className={styles.chartItem}>
                    <ChartWrapper
                      title="⚡ Speed Comparison"
                      subtitle={`Input lag comparison - lower is better (top ${inputLagData.length} controllers)`}
                    >
                      <InputLagComparisonChart data={inputLagData} />
                      <div className={styles.chartExplanation}>
                        <p>
                          <strong>Fastest:</strong>{" "}
                          {inputLagData.sort((a, b) => a.wired - b.wired)[0]
                            ?.name || "None"}
                          {inputLagData.length > 0 &&
                            ` (${
                              inputLagData.sort((a, b) => a.wired - b.wired)[0]
                                ?.wired || 0
                            }ms wired)`}
                        </p>
                      </div>
                    </ChartWrapper>
                  </div>

                  {/* Polling Rate Overview Chart */}
                  <div className={styles.chartItem}>
                    <ChartWrapper
                      title="📈 Polling Rate Overview"
                      subtitle="How responsive your controllers are - higher numbers = better gaming performance"
                    >
                      <TrendAreaChart
                        data={pollingChartData}
                        dataKey="value"
                        color="var(--primary-color)"
                      />
                      <div className={styles.chartExplanation}>
                        <p>
                          <strong>Performance level:</strong>{" "}
                          {averagePollingRate >= 1000
                            ? "🏆 Pro Gaming Ready"
                            : averagePollingRate >= 500
                            ? "🎮 Competitive Gaming"
                            : "🎯 Casual Gaming"}{" "}
                          (Avg: {averagePollingRate}Hz)
                        </p>
                      </div>
                    </ChartWrapper>
                  </div>
                </div>

                {/* Simple Summary */}
                <div className={styles.chartsSummary}>
                  <div className={styles.summaryHeader}>
                    <h4>📋 What this data tells us:</h4>
                  </div>
                  <div className={styles.summaryPoints}>
                    <div className={styles.summaryPoint}>
                      <span className={styles.pointIcon}>🎮</span>
                      <span>
                        Most controllers use{" "}
                        <strong>
                          {chartData.sort((a, b) => b.value - a.value)[0]
                            ?.name || "Standard"}
                        </strong>{" "}
                        layout
                      </span>
                    </div>
                    <div className={styles.summaryPoint}>
                      <span className={styles.pointIcon}>⚡</span>
                      <span>
                        Average speed is <strong>{averagePollingRate}Hz</strong>{" "}
                        - good for{" "}
                        {averagePollingRate >= 1000
                          ? "competitive esports"
                          : averagePollingRate >= 500
                          ? "competitive gaming"
                          : "casual gaming"}
                      </span>
                    </div>
                    <div className={styles.summaryPoint}>
                      <span className={styles.pointIcon}>🔧</span>
                      <span>
                        <strong>{hallEffectCount}</strong> controllers have
                        premium hall effect technology
                      </span>
                    </div>
                    <div className={styles.summaryPoint}>
                      <span className={styles.pointIcon}>💰</span>
                      <span>
                        Average price range is <strong>${averagePrice}</strong>{" "}
                        -{" "}
                        {averagePrice < 50
                          ? "budget friendly"
                          : averagePrice < 100
                          ? "mid-range"
                          : "premium"}{" "}
                        options
                      </span>
                    </div>
                  </div>
                </div>
              </SectionContent>
            </div>
          </section>

          {/* Platform Analytics Section - Enhanced */}
          <section className={`${styles.section} ${styles.platformSection}`}>
            <div className={`${styles.sectionCard} ${styles.fadeIn}`}>
              <SectionHeader
                title="🌐 Platform Analytics"
                subtitle="Comprehensive compatibility analysis across different gaming platforms"
              />
              <SectionContent>
                {/* Platform Overview Banner */}
                <div className={styles.platformBanner}>
                  <div className={styles.bannerContent}>
                    <div className={styles.bannerIcon}>
                      <span>🎮</span>
                    </div>
                    <div className={styles.bannerText}>
                      <h3>Cross-Platform Gaming Analysis</h3>
                      <p>
                        Discover which platforms your controllers support and
                        optimize your gaming setup across multiple devices.
                      </p>
                    </div>
                    <div className={styles.bannerStats}>
                      <div className={styles.bannerStat}>
                        <span className={styles.statNumber}>
                          {dataStats.platforms}
                        </span>
                        <span className={styles.statLabel}>Platforms</span>
                      </div>
                      <div className={styles.bannerStat}>
                        <span className={styles.statNumber}>
                          {dataStats.filteredCount}
                        </span>
                        <span className={styles.statLabel}>Controllers</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Enhanced Platform Layout with Color Themes */}
                <div className={styles.platformLayoutEnhanced}>
                  <div className={styles.platformStatsSection}>
                    <div className={styles.sectionTitleBlue}>
                      <span className={styles.titleIconBlue}>📊</span>
                      <h3>Platform Statistics</h3>
                      <span className={styles.titleBadge}>Analytics</span>
                    </div>
                    <div className={styles.platformStatsPanel}>
                      <PlatformStats data={filteredData} />
                    </div>
                  </div>

                  <div className={styles.platformCompatSection}>
                    <div className={styles.sectionTitleGreen}>
                      <span className={styles.titleIconGreen}>🔗</span>
                      <h3>Compatibility Matrix</h3>
                      <span className={styles.titleBadge}>Cross-Platform</span>
                    </div>
                    <div className={styles.platformCompatPanel}>
                      <PlatformCompatibility data={filteredData} />
                    </div>
                  </div>
                </div>

                {/* Enhanced Platform Insights Cards */}
                <div className={styles.platformInsights}>
                  <div className={styles.insightsHeader}>
                    <h4>🎯 Platform Insights & Recommendations</h4>
                    <p>
                      Key compatibility statistics and gaming recommendations
                    </p>
                  </div>

                  <div className={styles.insightsGrid}>
                    <div className={styles.insightCard} data-theme="pc">
                      <div className={styles.cardHeader}>
                        <span className={styles.cardIcon}>🖥️</span>
                        <span className={styles.cardTitle}>PC Gaming</span>
                      </div>
                      <div className={styles.cardContent}>
                        <div className={styles.cardStat}>
                          <span className={styles.statValue}>
                            {
                              filteredData.filter((item) => item.PC === "Yes")
                                .length
                            }
                          </span>
                          <span className={styles.statText}>
                            controllers support PC
                          </span>
                        </div>
                        <div className={styles.cardDescription}>
                          Perfect for competitive gaming and high-performance
                          setups
                        </div>
                      </div>
                    </div>

                    <div className={styles.insightCard} data-theme="console">
                      <div className={styles.cardHeader}>
                        <span className={styles.cardIcon}>🎮</span>
                        <span className={styles.cardTitle}>Console Gaming</span>
                      </div>
                      <div className={styles.cardContent}>
                        <div className={styles.cardStat}>
                          <span className={styles.statValue}>
                            {
                              filteredData.filter(
                                (item) =>
                                  item.PS5 === "Yes" ||
                                  item["Xbox S"] === "Yes" ||
                                  item["Nintendo Switch"] === "Yes"
                              ).length
                            }
                          </span>
                          <span className={styles.statText}>
                            console-ready controllers
                          </span>
                        </div>
                        <div className={styles.cardDescription}>
                          Multi-platform support for seamless console gaming
                        </div>
                      </div>
                    </div>

                    <div className={styles.insightCard} data-theme="mobile">
                      <div className={styles.cardHeader}>
                        <span className={styles.cardIcon}>📱</span>
                        <span className={styles.cardTitle}>Mobile Gaming</span>
                      </div>
                      <div className={styles.cardContent}>
                        <div className={styles.cardStat}>
                          <span className={styles.statValue}>
                            {
                              filteredData.filter(
                                (item) =>
                                  item.Android === "Yes" || item.iOs === "Yes"
                              ).length
                            }
                          </span>
                          <span className={styles.statText}>
                            mobile-compatible
                          </span>
                        </div>
                        <div className={styles.cardDescription}>
                          Perfect for gaming on smartphones and tablets
                        </div>
                      </div>
                    </div>

                    <div className={styles.insightCard} data-theme="universal">
                      <div className={styles.cardHeader}>
                        <span className={styles.cardIcon}>🌐</span>
                        <span className={styles.cardTitle}>
                          Universal Support
                        </span>
                      </div>
                      <div className={styles.cardContent}>
                        <div className={styles.cardStat}>
                          <span className={styles.statValue}>
                            {
                              filteredData.filter(
                                (item) =>
                                  [
                                    item.PC,
                                    item.PS5,
                                    item["Xbox S"],
                                    item["Nintendo Switch"],
                                    item.Android,
                                    item.iOs,
                                  ].filter((platform) => platform === "Yes")
                                    .length >= 4
                              ).length
                            }
                          </span>
                          <span className={styles.statText}>
                            multi-platform controllers
                          </span>
                        </div>
                        <div className={styles.cardDescription}>
                          Controllers that work across 4+ platforms
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </SectionContent>
            </div>
          </section>

          {/* Controller Database Section */}
          <section className={`${styles.section} ${styles.databaseSection}`}>
            <div className={`${styles.sectionCard} ${styles.slideInLeft}`}>
              <SectionHeader
                title="🎮 Controller Database"
                subtitle="Detailed specifications and compatibility information for all controllers"
              />
              <SectionContent>
                <div className={styles.databaseLayout}>
                  <ControllerTable data={filteredData} />
                </div>
              </SectionContent>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default App;
