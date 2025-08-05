import styles from "./Grid.module.css";

const getColsClass = (cols) => {
  switch (cols) {
    case 1:
      return styles.gridCols1;
    case 2:
      return styles.gridCols2;
    case 3:
      return styles.gridCols3;
    case 4:
      return styles.gridCols4;
    default:
      return styles.gridCols2;
  }
};

const getGapClass = (gap) => {
  switch (gap) {
    case "sm":
      return styles.gapSm;
    case "md":
      return styles.gapMd;
    case "lg":
      return styles.gapLg;
    default:
      return styles.gapMd;
  }
};

const getSpanClass = (span) => {
  switch (span) {
    case 1:
      return styles.span1;
    case 2:
      return styles.span2;
    case 3:
      return styles.span3;
    case 4:
      return styles.span4;
    default:
      return styles.span1;
  }
};

export const Grid = ({ children, cols = 2, gap = "md", className = "" }) => {
  const gridClasses = [
    styles.grid,
    getColsClass(cols),
    getGapClass(gap),
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return <div className={gridClasses}>{children}</div>;
};

export const GridItem = ({ children, span = 1, className = "" }) => {
  const itemClasses = [styles.gridItem, getSpanClass(span), className]
    .filter(Boolean)
    .join(" ");

  return <div className={itemClasses}>{children}</div>;
};
