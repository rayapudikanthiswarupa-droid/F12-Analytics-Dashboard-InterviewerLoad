// Core data types for the Interviewer Load Analytics Dashboard

export type InterviewStatus = "completed" | "scheduled" | "cancelled";

export interface Interview {
  id: string;
  candidateName: string;
  role: string;
  date: string; // ISO date string
  status: InterviewStatus;
  durationMinutes: number;
}

export interface Interviewer {
  id: string;
  name: string;
  team: string;
  avatarColor: string;
  interviews: Interview[];
}

export interface InterviewerLoadSummary {
  id: string;
  name: string;
  team: string;
  avatarColor: string;
  totalInterviews: number;
  completed: number;
  scheduled: number;
  cancelled: number;
  totalHours: number;
  loadLevel: "Light" | "Balanced" | "Heavy" | "Overloaded";
}

export interface TeamDistribution {
  team: string;
  totalInterviews: number;
  interviewerCount: number;
  avgPerInterviewer: number;
}
