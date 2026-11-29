// Year filters for dashboard charts: default to the current year and list the
// current year plus the previous few, so charts are never empty when a new year starts.
export const CURRENT_YEAR = String(new Date().getFullYear());

export const getYearOptions = (count = 4) =>
  Array.from({ length: count }, (_, i) => {
    const y = String(Number(CURRENT_YEAR) - i);
    return { label: y, value: y, key: y };
  });
