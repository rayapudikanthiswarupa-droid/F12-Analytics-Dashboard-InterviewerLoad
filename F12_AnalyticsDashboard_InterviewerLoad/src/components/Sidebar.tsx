export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="sidebar-brand-mark">HQ</div>
        <div className="sidebar-brand-text">
          Hiring Console
          <span>Recruiter / Captain</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        <div className="sidebar-nav-item">Candidate Pipeline</div>
        <div className="sidebar-nav-item">Interview Calendar</div>
        <div className="sidebar-nav-item">Scorecards</div>
        <div className="sidebar-nav-item active">Interviewer Load</div>
        <div className="sidebar-nav-item">Funnel Metrics</div>
        <div className="sidebar-nav-item">Team Management</div>
      </nav>

      <div className="sidebar-footer">
        F12 · Analytics Dashboard
        <br />
        Interviewer Load Module
      </div>
    </aside>
  );
}
