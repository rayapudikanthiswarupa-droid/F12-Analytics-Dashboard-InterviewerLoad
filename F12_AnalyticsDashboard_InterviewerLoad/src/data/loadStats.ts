import type { Interviewer, InterviewerLoadSummary, TeamDistribution } from "../types";

/**
 * Computes a workload summary for each interviewer:
 * total interviews, breakdown by status, total hours, and a
 * qualitative load level used for the distribution report.
 */
export function computeLoadSummaries(interviewers: Interviewer[]): InterviewerLoadSummary[] {
  const summaries = interviewers.map((interviewer) => {
    const completed = interviewer.interviews.filter((i) => i.status === "completed").length;
    const scheduled = interviewer.interviews.filter((i) => i.status === "scheduled").length;
    const cancelled = interviewer.interviews.filter((i) => i.status === "cancelled").length;
    const totalInterviews = interviewer.interviews.length;
    const totalMinutes = interviewer.interviews
      .filter((i) => i.status !== "cancelled")
      .reduce((sum, i) => sum + i.durationMinutes, 0);

    return {
      id: interviewer.id,
      name: interviewer.name,
      team: interviewer.team,
      avatarColor: interviewer.avatarColor,
      totalInterviews,
      completed,
      scheduled,
      cancelled,
      totalHours: Math.round((totalMinutes / 60) * 10) / 10,
      loadLevel: "Balanced" as InterviewerLoadSummary["loadLevel"], // placeholder, set below
    };
  });

  // Determine load level relative to the team average so it reflects
  // genuine distribution rather than arbitrary fixed thresholds.
  const avg =
    summaries.reduce((sum, s) => sum + s.totalInterviews, 0) / Math.max(summaries.length, 1);

  return summaries.map((s) => {
    let loadLevel: InterviewerLoadSummary["loadLevel"] = "Balanced";
    if (s.totalInterviews >= avg * 1.5) loadLevel = "Overloaded";
    else if (s.totalInterviews >= avg * 1.15) loadLevel = "Heavy";
    else if (s.totalInterviews <= avg * 0.6) loadLevel = "Light";
    return { ...s, loadLevel };
  });
}

/**
 * Aggregates interviewer load by team to produce a distribution report:
 * total interviews per team and the average load per interviewer in that team.
 */
export function computeTeamDistribution(summaries: InterviewerLoadSummary[]): TeamDistribution[] {
  const byTeam = new Map<string, { total: number; count: number }>();

  summaries.forEach((s) => {
    const entry = byTeam.get(s.team) ?? { total: 0, count: 0 };
    entry.total += s.totalInterviews;
    entry.count += 1;
    byTeam.set(s.team, entry);
  });

  return Array.from(byTeam.entries()).map(([team, { total, count }]) => ({
    team,
    totalInterviews: total,
    interviewerCount: count,
    avgPerInterviewer: Math.round((total / count) * 10) / 10,
  }));
}
