import type { InterviewerLoadSummary } from "../types";

interface Props {
  summaries: InterviewerLoadSummary[];
}

const badgeClass: Record<InterviewerLoadSummary["loadLevel"], string> = {
  Light: "light",
  Balanced: "balanced",
  Heavy: "heavy",
  Overloaded: "overloaded",
};

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function LoadStatsTable({ summaries }: Props) {
  const maxTotal = Math.max(...summaries.map((s) => s.totalInterviews), 1);
  const sorted = [...summaries].sort((a, b) => b.totalInterviews - a.totalInterviews);

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Interviewer</th>
            <th>Total</th>
            <th>Completed</th>
            <th>Scheduled</th>
            <th>Cancelled</th>
            <th>Hours</th>
            <th>Load</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((s) => (
            <tr key={s.id}>
              <td>
                <div className="interviewer-cell">
                  <div className="avatar" style={{ background: s.avatarColor }}>
                    {initials(s.name)}
                  </div>
                  <div>
                    <div className="interviewer-name">{s.name}</div>
                    <div className="team-tag">{s.team}</div>
                  </div>
                </div>
              </td>
              <td className="num-mono">{s.totalInterviews}</td>
              <td className="num-mono">{s.completed}</td>
              <td className="num-mono">{s.scheduled}</td>
              <td className="num-mono">{s.cancelled}</td>
              <td className="num-mono">{s.totalHours}h</td>
              <td>
                <div className="bar-cell">
                  <div className="bar-track">
                    <div
                      className="bar-fill"
                      style={{
                        width: `${Math.round((s.totalInterviews / maxTotal) * 100)}%`,
                        background:
                          s.loadLevel === "Overloaded"
                            ? "#F87171"
                            : s.loadLevel === "Heavy"
                            ? "#FBBF24"
                            : s.loadLevel === "Light"
                            ? "#34D399"
                            : "#6C7CFF",
                      }}
                    />
                  </div>
                </div>
              </td>
              <td>
                <span className={`badge ${badgeClass[s.loadLevel]}`}>{s.loadLevel}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
