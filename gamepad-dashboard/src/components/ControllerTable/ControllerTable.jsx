import { useState } from "react";
import { ChevronUp, ChevronDown, Search } from "lucide-react";
import styles from "./ControllerTable.module.css";

export const ControllerTable = ({ data }) => {
  const [sortField, setSortField] = useState("polling");
  const [sortDirection, setSortDirection] = useState("desc");
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Debug: Log data received
  console.log("🎮 ControllerTable received data:", {
    count: data?.length || 0,
    firstItem: data?.[0]?.Name,
    sampleItems: data?.slice(0, 3)?.map((item) => item.Name),
  });

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("desc");
    }
    setCurrentPage(1);
  };

  // Filter data based on search term
  const filteredData = data.filter((item) =>
    item.Name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Sort data
  const sortedData = [...filteredData].sort((a, b) => {
    let aValue, bValue;

    switch (sortField) {
      case "name":
        aValue = a.Name;
        bValue = b.Name;
        break;
      case "polling":
        aValue = a["Maximum Polling Rate [Hz]"];
        bValue = b["Maximum Polling Rate [Hz]"];
        break;
      case "layout":
        aValue = a.Layout;
        bValue = b.Layout;
        break;
      default:
        return 0;
    }

    if (typeof aValue === "string" && typeof bValue === "string") {
      return sortDirection === "asc"
        ? aValue.localeCompare(bValue)
        : bValue.localeCompare(aValue);
    }

    return sortDirection === "asc" ? aValue - bValue : bValue - aValue;
  });

  // Paginate data
  const totalPages = Math.ceil(sortedData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = sortedData.slice(startIndex, startIndex + itemsPerPage);

  const getSortIcon = (field) => {
    if (sortField !== field)
      return <ChevronUp className={styles["sort-icon"]} />;
    return sortDirection === "asc" ? (
      <ChevronUp className={styles["sort-icon"]} />
    ) : (
      <ChevronDown className={styles["sort-icon"]} />
    );
  };

  const getCompatibilityBadge = (compatibility) => {
    const level = compatibility?.toLowerCase() || "";
    if (level.includes("excellent") || level.includes("perfect")) {
      return <span className={styles["badge-success"]}>Excellent</span>;
    } else if (level.includes("good") || level.includes("compatible")) {
      return <span className={styles["badge-warning"]}>Good</span>;
    } else if (level.includes("limited") || level.includes("partial")) {
      return <span className={styles["badge-error"]}>Limited</span>;
    }
    return <span className={styles["badge-neutral"]}>Unknown</span>;
  };

  return (
    <div className={styles["table-container"]}>
      <div className={styles["table-header"]}>
        <h3 className={styles["table-title"]}>Controller Database</h3>
        <div className={styles["table-actions"]}>
          <div className={styles["search-container"]}>
            <Search className={styles["search-icon"]} />
            <input
              type="text"
              placeholder="Search controllers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={styles["search-input"]}
            />
          </div>
          <button className={styles["filter-button"]}>
            <span>Filters</span>
          </button>
        </div>
      </div>

      <div className={styles["table-wrapper"]}>
        <table className={styles.table}>
          <thead className={styles["table-head"]}>
            <tr className={styles["table-head-row"]}>
              <th
                className={`${styles["table-head-cell"]} ${styles.sortable}`}
                onClick={() => handleSort("name")}
              >
                Controller Name
                {getSortIcon("name")}
              </th>
              <th
                className={`${styles["table-head-cell"]} ${styles.sortable}`}
                onClick={() => handleSort("polling")}
              >
                Polling Rate (Hz)
                {getSortIcon("polling")}
              </th>
              <th
                className={`${styles["table-head-cell"]} ${styles.sortable}`}
                onClick={() => handleSort("layout")}
              >
                Layout
                {getSortIcon("layout")}
              </th>
              <th className={styles["table-head-cell"]}>Connection</th>
              <th className={styles["table-head-cell"]}>Compatibility</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((controller, index) => (
              <tr key={index} className={styles["table-body-row"]}>
                <td className={styles["table-body-cell"]}>
                  <span className={styles["controller-name"]}>
                    {controller.Name}
                  </span>
                  {controller.Brand && (
                    <div className={styles["controller-brand"]}>
                      {controller.Brand}
                    </div>
                  )}
                </td>
                <td className={styles["table-body-cell"]}>
                  <span className={styles["polling-rate"]}>
                    {controller["Maximum Polling Rate [Hz]"] || "Unknown"}
                  </span>
                </td>
                <td className={styles["table-body-cell"]}>
                  <span className={styles["layout-type"]}>
                    {controller.Layout || "Standard"}
                  </span>
                </td>
                <td className={styles["table-body-cell"]}>
                  <span className={styles["connection-type"]}>
                    {controller["Connection Type"] || "Wired"}
                  </span>
                </td>
                <td className={styles["table-body-cell"]}>
                  {getCompatibilityBadge(controller.Compatibility)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className={styles.pagination}>
          <button
            className={styles["pagination-button"]}
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
          >
            Previous
          </button>
          <span className={styles["pagination-info"]}>
            Page {currentPage} of {totalPages}
          </span>
          <button
            className={styles["pagination-button"]}
            onClick={() =>
              setCurrentPage(Math.min(totalPages, currentPage + 1))
            }
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};
