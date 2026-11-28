// Date helpers for experience and education entries.
export const formatRange = (start?: string, end?: string) => {
  const startLabel = start ? formatMonth(start) : "";
  const endLabel = end ? formatMonth(end) : "Present";
  return startLabel ? `${startLabel} – ${endLabel}` : endLabel;
};

export function formatMonth(value: string) {
  // Accepts "YYYY", "YYYY-MM", or "YYYY-MM-DD".
  const parts = value.split("-");
  if (parts.length === 1) return parts[0];
  const [year, month] = parts;
  const date = new Date(Number(year), Number(month) - 1, 1);
  return date.toLocaleString("en-US", { month: "short", year: "numeric" });
}
