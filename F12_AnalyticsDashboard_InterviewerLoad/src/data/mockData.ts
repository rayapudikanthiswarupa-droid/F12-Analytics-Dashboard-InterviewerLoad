import type { Interviewer } from "../types";

// Mock data simulating interviewer workload across teams.
// Backend integration not required per task spec — all data is local/mock.

const colors = [
  "#5B6CFF",
  "#FF8A5B",
  "#2BB3A3",
  "#E85D75",
  "#9B5DE5",
  "#3FA7D6",
  "#F4A259",
  "#5FAD56",
];

export const interviewers: Interviewer[] = [
  {
    id: "int-01",
    name: "Ritika Sharma",
    team: "Frontend",
    avatarColor: colors[0],
    interviews: gen("int-01", 11, 2, 1),
  },
  {
    id: "int-02",
    name: "Manoj Verma",
    team: "Backend",
    avatarColor: colors[1],
    interviews: gen("int-02", 7, 1, 1),
  },
  {
    id: "int-03",
    name: "Sneha Patil",
    team: "Backend",
    avatarColor: colors[2],
    interviews: gen("int-03", 15, 2, 1),
  },
  {
    id: "int-04",
    name: "Arjun Reddy",
    team: "Data Science",
    avatarColor: colors[3],
    interviews: gen("int-04", 4, 2, 0),
  },
  {
    id: "int-05",
    name: "Farah Khan",
    team: "Frontend",
    avatarColor: colors[4],
    interviews: gen("int-05", 9, 1, 1),
  },
  {
    id: "int-06",
    name: "Devansh Mehta",
    team: "Platform",
    avatarColor: colors[5],
    interviews: gen("int-06", 17, 3, 1),
  },
  {
    id: "int-07",
    name: "Lavanya Iyer",
    team: "Data Science",
    avatarColor: colors[6],
    interviews: gen("int-07", 6, 2, 0),
  },
  {
    id: "int-08",
    name: "Karthik Subramanian",
    team: "Platform",
    avatarColor: colors[7],
    interviews: gen("int-08", 2, 2, 0),
  },
];

function gen(
  prefix: string,
  completed: number,
  scheduled: number,
  cancelled: number
) {
  const roles = ["Frontend Engineer", "Backend Engineer", "Data Analyst", "Product Designer", "DevOps Engineer"];
  const candidates = [
    "Aarav Kapoor", "Diya Joshi", "Vihaan Nair", "Saanvi Rao", "Ishaan Gupta",
    "Anaya Bhatt", "Reyansh Singh", "Myra Chawla", "Kabir Malhotra", "Aadhya Pillai",
    "Vivaan Shah", "Ira Desai", "Shaurya Menon", "Navya Kulkarni", "Yuvraj Sinha",
    "Pari Agarwal", "Arnav Bose", "Riya Chatterjee", "Dhruv Saxena", "Anika Trivedi",
  ];
  const out = [];
  let idx = 0;
  for (let i = 0; i < completed; i++) {
    out.push(mkInterview(prefix, idx++, candidates, roles, "completed"));
  }
  for (let i = 0; i < scheduled; i++) {
    out.push(mkInterview(prefix, idx++, candidates, roles, "scheduled"));
  }
  for (let i = 0; i < cancelled; i++) {
    out.push(mkInterview(prefix, idx++, candidates, roles, "cancelled"));
  }
  return out;
}

function mkInterview(
  prefix: string,
  idx: number,
  candidates: string[],
  roles: string[],
  status: "completed" | "scheduled" | "cancelled"
) {
  const day = 1 + ((idx * 3 + prefix.length) % 27);
  const month = 6; // June 2026
  const date = `2026-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  const durationOptions = [30, 45, 60];
  return {
    id: `${prefix}-iv-${idx}`,
    candidateName: candidates[(idx + prefix.length) % candidates.length],
    role: roles[(idx + prefix.charCodeAt(prefix.length - 1)) % roles.length],
    date,
    status,
    durationMinutes: durationOptions[idx % durationOptions.length],
  };
}
