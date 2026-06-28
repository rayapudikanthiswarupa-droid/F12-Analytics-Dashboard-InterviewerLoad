import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import type { InterviewerLoadSummary } from "../types";

interface Props {
  summaries: InterviewerLoadSummary[];
}

const levelColor: Record<InterviewerLoadSummary["loadLevel"], string> = {
  Light: "#34D399",
  Balanced: "#6C7CFF",
  Heavy: "#FBBF24",
  Overloaded: "#F87171",
};

function CustomTooltip({ active, payload }: any) {
  if (!active || !payload || !payload.length) return null;
  const d: InterviewerLoadSummary = payload[0].payload;
  return (
    <div
      style={{
        background: "#1D212B",
        border: "1px solid #2A2F3A",
        borderRadius: 10,
        padding: "10px 14px",
        fontSize: 12.5,
        color: "#EDEFF4",
      }}
    >
      <div style={{ fontWeight: 600, marginBottom: 6 }}>{d.name}</div>
      <div style={{ color: "#9AA1B2" }}>{d.team}</div>
      <div style={{ marginTop: 6 }}>
        Total interviews: <strong>{d.totalInterviews}</strong>
      </div>
      <div>
        Completed {d.completed} · Scheduled {d.scheduled} · Cancelled {d.cancelled}
      </div>
      <div style={{ marginTop: 4, color: levelColor[d.loadLevel] }}>{d.loadLevel} load</div>
    </div>
  );
}

export default function InterviewerLoadChart({ summaries }: Props) {
  const data = [...summaries].sort((a, b) => b.totalInterviews - a.totalInterviews);
  const firstName = (full: string) => full.split(" ")[0];

  return (
    <div className="panel">
      <div className="panel-header">
        <div>
          <div className="panel-title">Interviewer Load — Interviews Conducted</div>
          <div className="panel-subtitle">Sorted highest to lowest, current month</div>
        </div>
        <div className="legend-row">
          {(["Light", "Balanced", "Heavy", "Overloaded"] as const).map((level) => (
            <span key={level}>
              <span className="legend-dot" style={{ background: levelColor[level] }} />
              {level}
            </span>
          ))}
        </div>
      </div>

      <div style={{ width: "100%", height: 280 }}>
        <ResponsiveContainer>
          <BarChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: -16 }} barCategoryGap={22}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2A2F3A" vertical={false} />
            <XAxis
              dataKey="name"
              tickFormatter={firstName}
              tick={{ fill: "#9AA1B2", fontSize: 11.5 }}
              axisLine={{ stroke: "#2A2F3A" }}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "#9AA1B2", fontSize: 11.5 }}
              axisLine={false}
              tickLine={false}
              allowDecimals={false}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
            <Bar dataKey="totalInterviews" radius={[6, 6, 0, 0]} maxBarSize={42}>
              {data.map((entry) => (
                <Cell key={entry.id} fill={levelColor[entry.loadLevel]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
