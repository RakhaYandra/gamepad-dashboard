import { RotateCcw, Filter } from "lucide-react";
import styles from "./SimpleFilterPanel.module.css";

export const SimpleFilterPanel = ({ filters, onFiltersChange, data }) => {
  const platforms = [
    { value: "all", label: "All Platforms" },
    { value: "PC", label: "PC" },
    { value: "Xbox S", label: "Xbox Series S/X" },
    { value: "PS5", label: "PlayStation 5" },
    { value: "Nintendo Switch", label: "Nintendo Switch" },
    { value: "Android", label: "Android" },
    { value: "iOs", label: "iOS" },
  ];

  const getUniqueValues = (data, field) => {
    if (!data || !Array.isArray(data)) return [];
    const values = data.map((item) => item[field]).filter(Boolean);
    return [...new Set(values)].sort();
  };

  const layouts = ["all", ...getUniqueValues(data, "Layout")];
  const handleFilterChange = (key, value) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const resetFilters = () => {
    onFiltersChange({
      platform: "all",
      layout: "all",
      hallEffectJoystick: "all",
      hallEffectTrigger: "all",
      gyroscope: "all",
      pollingRateMin: 0,
      pollingRateMax: 1000,
    });
  };

  const getActiveFilterCount = () => {
    let count = 0;
    if (filters.platform !== "all") count++;
    if (filters.layout !== "all") count++;
    if (filters.hallEffectJoystick !== "all") count++;
    if (filters.hallEffectTrigger !== "all") count++;
    if (filters.gyroscope !== "all") count++;
    if (filters.pollingRateMin > 0 || filters.pollingRateMax < 1000) count++;
    return count;
  };

  const activeFilters = getActiveFilterCount();

  return (
    <div className={styles.filterPanel}>
      <div className={styles.filterHeader}>
        <div className={styles.filterHeaderContent}>
          <div className={styles.filterHeaderIcon}>
            <Filter className={styles.filterIcon} />
          </div>
          <div className={styles.filterHeaderText}>
            <h3 className={styles.filterTitle}>Filter Controls</h3>
            {activeFilters > 0 && (
              <span className={styles.activeFiltersBadge}>
                {activeFilters} active filter{activeFilters > 1 ? "s" : ""}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className={styles.filterGrid}>
        {/* Platform Filter */}
        <div className={styles.filterGroup}>
          <label className={styles.filterLabel}>
            <span className={styles.filterLabelText}>Platform</span>
            {filters.platform !== "all" && (
              <span className={styles.filterIndicator}></span>
            )}
          </label>
          <select
            className={styles.filterSelect}
            value={filters.platform}
            onChange={(e) => handleFilterChange("platform", e.target.value)}
          >
            {platforms.map((platform) => (
              <option key={platform.value} value={platform.value}>
                {platform.label}
              </option>
            ))}
          </select>
        </div>

        {/* Layout Filter */}
        <div className={styles.filterGroup}>
          <label className={styles.filterLabel}>
            <span className={styles.filterLabelText}>Layout</span>
            {filters.layout !== "all" && (
              <span className={styles.filterIndicator}></span>
            )}
          </label>
          <select
            className={styles.filterSelect}
            value={filters.layout}
            onChange={(e) => handleFilterChange("layout", e.target.value)}
          >
            {layouts.map((layout) => (
              <option key={layout} value={layout}>
                {layout === "all" ? "All Layouts" : layout}
              </option>
            ))}
          </select>
        </div>

        {/* Hall Effect Joystick Filter */}
        <div className={styles.filterGroup}>
          <label className={styles.filterLabel}>
            <span className={styles.filterLabelText}>Hall Effect Joystick</span>
            {filters.hallEffectJoystick !== "all" && (
              <span className={styles.filterIndicator}></span>
            )}
          </label>
          <select
            className={styles.filterSelect}
            value={filters.hallEffectJoystick}
            onChange={(e) =>
              handleFilterChange("hallEffectJoystick", e.target.value)
            }
          >
            <option value="all">All</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
          </select>
        </div>

        {/* Hall Effect Trigger Filter */}
        <div className={styles.filterGroup}>
          <label className={styles.filterLabel}>
            <span className={styles.filterLabelText}>Hall Effect Trigger</span>
            {filters.hallEffectTrigger !== "all" && (
              <span className={styles.filterIndicator}></span>
            )}
          </label>
          <select
            className={styles.filterSelect}
            value={filters.hallEffectTrigger}
            onChange={(e) =>
              handleFilterChange("hallEffectTrigger", e.target.value)
            }
          >
            <option value="all">All</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
          </select>
        </div>

        {/* Gyroscope Filter */}
        <div className={styles.filterGroup}>
          <label className={styles.filterLabel}>
            <span className={styles.filterLabelText}>Gyroscope</span>
            {filters.gyroscope !== "all" && (
              <span className={styles.filterIndicator}></span>
            )}
          </label>
          <select
            className={styles.filterSelect}
            value={filters.gyroscope}
            onChange={(e) => handleFilterChange("gyroscope", e.target.value)}
          >
            <option value="all">All</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
          </select>
        </div>

        {/* Polling Rate Range */}
        <div className={styles.filterGroup}>
          <label className={styles.filterLabel}>
            <span className={styles.filterLabelText}>Polling Rate (Hz)</span>
            {(filters.pollingRateMin > 0 || filters.pollingRateMax < 1000) && (
              <span className={styles.filterIndicator}></span>
            )}
          </label>
          <div className={styles.rangeInputs}>
            <input
              type="number"
              className={styles.rangeInput}
              placeholder="Min"
              value={filters.pollingRateMin}
              onChange={(e) =>
                handleFilterChange(
                  "pollingRateMin",
                  parseInt(e.target.value) || 0
                )
              }
            />
            <span className={styles.rangeSeparator}>to</span>
            <input
              type="number"
              className={styles.rangeInput}
              placeholder="Max"
              value={filters.pollingRateMax}
              onChange={(e) =>
                handleFilterChange(
                  "pollingRateMax",
                  parseInt(e.target.value) || 1000
                )
              }
            />
          </div>
        </div>
      </div>

      {/* Reset Section */}
      <div className={styles.resetSection}>
        <button
          className={styles.resetButton}
          onClick={resetFilters}
          disabled={activeFilters === 0}
        >
          <RotateCcw className={styles.resetIcon} />
          Reset All Filters
        </button>
      </div>
    </div>
  );
};
