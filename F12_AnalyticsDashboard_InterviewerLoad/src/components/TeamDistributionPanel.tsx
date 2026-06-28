import type { TeamDistribution } from "../types";

interface Props {
  distribution: TeamDistribution[];
}

const teamColor: Record<string, string> = {
  Frontend: "#6C7CFF",
  Backend: "#FF8A5B",
  "Data Science": "#2BB3A3",
  Platform: "#E85D75",
};

export default function TeamDistributionPanel({ distribution }: Props) {
  const maxTotal = Math.max(...distribution.map((d) => d.totalInterviews), 1);
  const sorted = [...distribution].sort((a, b) => b.totalInterviews - a.totalInterviews);

  return (
    <div className="panel">
      <div className="panel-header">
        <div>
          <div className="panel-title">Distribution Report — By Team</div>
          <div className="panel-subtitle">Total load and average per interviewer</div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 16, paddingBottom: 16 }}>
        {sorted.map((team) => {
          const color = teamColor[team.team] ?? "#6C7CFF";
          const widthPct = Math.round((team.totalInterviews / maxTotal) * 100);
          return (
            <div key={team.team}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: 12.5,
                  marginBottom: 6,
                }}
              >
                <span style={{ color: "var(--text-primary)", fontWeight: 500 }}>
                  {team.team}
                  <span style={{ color: "var(--text-muted)", fontWeight: 400 }}>
                    {" "}
                    · {team.interviewerCount} interviewer{team.interviewerCount > 1 ? "s" : ""}
                  </span>
                </span>
                <span className="num-mono">
                  {team.totalInterviews} total · {team.avgPerInterviewer} avg
                </span>
              </div>
              <div className="bar-track">
                <div
                  className="bar-fill"
                  style={{ width: `${widthPct}%`, background: color }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
