import type { ScraperSourceQualityRow } from "../types";

type Props = {
  rows: ScraperSourceQualityRow[];
};

const formatLatest = (minutesSinceLatest: number | null) => {
  if (minutesSinceLatest === null) return "No snapshots yet";
  if (minutesSinceLatest < 1) return "just now";
  if (minutesSinceLatest < 60) return `${minutesSinceLatest} min ago`;
  const hours = Math.floor(minutesSinceLatest / 60);
  const minutes = minutesSinceLatest % 60;
  if (hours < 24) return `${hours}h ${minutes}m ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
};

export const SourceQualityPanel = ({ rows }: Props) => {
  const sortedRows = [...rows].sort((left, right) => {
    const leftCoverage = left.effective_coverage_pct_24h ?? left.coverage_pct_24h;
    const rightCoverage = right.effective_coverage_pct_24h ?? right.coverage_pct_24h;
    if (leftCoverage !== rightCoverage) {
      return rightCoverage - leftCoverage;
    }
    return right.matched_skus_24h - left.matched_skus_24h;
  });

  return (
    <section className="panel panel-source-quality">
      <h2>Scraper Source Quality</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Source</th>
              <th className="align-right">Matched SKUs</th>
              <th className="align-right">Snapshots</th>
              <th>Latest</th>
            </tr>
          </thead>
          <tbody>
            {sortedRows.length === 0 ? (
              <tr>
                <td colSpan={4}>No competitor sources configured.</td>
              </tr>
            ) : (
              sortedRows.map((row) => (
                <tr key={row.source_id}>
                  <td>{row.source_name}</td>
                  <td className="align-right">{row.matched_skus_24h}</td>
                  <td className="align-right">{row.snapshots_24h}</td>
                  <td>{formatLatest(row.minutes_since_latest)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};
