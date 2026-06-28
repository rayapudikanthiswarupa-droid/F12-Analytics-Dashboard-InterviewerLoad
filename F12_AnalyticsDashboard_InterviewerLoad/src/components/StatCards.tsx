import type { InterviewerLoadSummary } from "../types";

interface Props {
  summaries: InterviewerLoadSummary[];
}

export default function StatCards({ summaries }: Props) {
  const totalInterviews = summaries.reduce((sum, s) => sum + s.totalInterviews, 0);
  const totalHours = Math.round(summaries.reduce((sum, s) => sum + s.totalHours, 0) * 10) / 10;
  const avgPerInterviewer =
    Math.round((totalInterviews / Math.max(summaries.length, 1)) * 10) / 10;
  const overloadedCount = summaries.filter((s) => s.loadLevel === "Overloaded").length;

  const cards = [
    {
      label: "Total Interviews (This Month)",
      value: totalInterviews.toString(),
      delta: { text: "Across all teams", tone: "flat" as const },
    },
    {
      label: "Total Interview Hours",
      value: `${totalHours}h`,
      delta: { text: "Completed + scheduled", tone: "flat" as const },
    },
    {
      label: "Avg. Load / Interviewer",
      value: avgPerInterviewer.toString(),
      delta: { text: "Interviews per person", tone: "flat" as const },
    },
    {
      label: "Overloaded Interviewers",
      value: overloadedCount.toString(),
      delta: {
        text: overloadedCount > 0 ? "Needs rebalancing" : "All within range",
        tone: overloadedCount > 0 ? ("down" as const) : ("up" as const),
      },
    },
  ];

  return (
    <div className="stat-grid">
      {cards.map((card) => (
        <div className="stat-card" key={card.label}>
          <div className="stat-card-label">{card.label}</div>
          <div className="stat-card-value">{card.value}</div>
          <div className={`stat-card-delta ${card.delta.tone}`}>{card.delta.text}</div>
        </div>
      ))}
    </div>
  );
}
