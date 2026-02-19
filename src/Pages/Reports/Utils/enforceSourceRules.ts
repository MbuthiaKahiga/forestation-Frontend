import type { ReportSource } from "../types";

const SOURCE_MIN_YEAR: Record<ReportSource, number | undefined> = {
  SENTINEL: 2016,
  HANSEN: undefined, // Hansen supports earlier years
};

export function enforceSourceRules(
  source: ReportSource,
  startYear: number,
  endYear: number
) {
  const minYear = SOURCE_MIN_YEAR[source];

  if (minYear && startYear < minYear) {
    throw new Error(
      `${source} data is available from ${minYear} onwards. Use HANSEN for years before ${minYear}.`
    );
  }

  return true;
}
