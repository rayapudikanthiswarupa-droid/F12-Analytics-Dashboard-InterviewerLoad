import Sidebar from "./components/Sidebar";
import StatCards from "./components/StatCards";
import InterviewerLoadChart from "./components/InterviewerLoadChart";
import TeamDistributionPanel from "./components/TeamDistributionPanel";
import LoadStatsTable from "./components/LoadStatsTable";
import { interviewers } from "./data/mockData";
import { computeLoadSummaries, computeTeamDistribution } from "./data/loadStats";

function App() {
  const summaries = computeLoadSummaries(interviewers);
  const distribution = computeTeamDistribution(summaries);

  return (
    <div className="app-shell">
      <Sidebar />

      <main className="main">
        <div className="page-header">
          <div>
            <div className="page-header-eyebrow">F12 · Analytics Dashboard</div>
            <h1>Interviewer Load</h1>
            <p>
              Track how interview workload is distributed across interviewers and teams,
              so captains can rebalance assignments before anyone gets overloaded.
            </p>
          </div>
          <div className="period-pill">
            Period: <strong>June 2026</strong>
          </div>
        </div>

        <StatCards summaries={summaries} />

        <div className="panel-grid">
          <InterviewerLoadChart summaries={summaries} />
          <TeamDistributionPanel distribution={distribution} />
        </div>

        <LoadStatsTable summaries={summaries} />
      </main>
    </div>
  );
}

export default App;
