import { useMemo } from "react";
import { patients, doctors } from "../data/dummyData";
import "./Dashboard.css";

function Dashboard() {
  console.log("Dashboard rendered");

  // useMemo — runs only once (empty dependency array)
  const stats = useMemo(() => {
    console.log("useMemo: calculating stats... (only once)");
    return {
      totalPatients: patients.length,
      totalDoctors:  doctors.length,
    };
  }, []);

  return (
    <div className="dashboard-page">
      <h2>🏠 Dashboard</h2>
      <p className="dashboard-subtitle">
        useMemo() calculates totals — open console to see it logs only once!
      </p>

      <div className="stat-cards">
        <div className="stat-card blue">
          <div className="stat-number">{stats.totalPatients}</div>
          <div className="stat-label">🧑‍⚕️ Total Patients</div>
        </div>
        <div className="stat-card green">
          <div className="stat-number">{stats.totalDoctors}</div>
          <div className="stat-label">👨‍⚕️ Total Doctors</div>
        </div>
      </div>

      <div className="info-box yellow">
        <strong>Learning Note - useMemo:</strong> Even if this page re-renders,
        the totals are NOT recalculated. React reuses the cached result.
        Open console and refresh — the log appears only once!
      </div>
    </div>
  );
}

export default Dashboard;
