import { useState, useMemo, useCallback } from "react";
import { patients } from "../data/dummyData";
import PatientCard from "../components/PatientCard";
import "./Patients.css";

function Patients() {
  console.log("Patients page rendered");

  const [search, setSearch] = useState("");
  const [count, setCount]   = useState(0);

  // useCallback — same function reference across renders
  const handleSearch = useCallback((e) => {
    setSearch(e.target.value);
  }, []);

  const handleClick = useCallback(() => {
    setCount((prev) => prev + 1);
    console.log("Re-render triggered! PatientCards will NOT re-render (React.memo works!)");
  }, []);

  // useMemo — only recalculates when search changes
  const filteredPatients = useMemo(() => {
    console.log("useMemo: filtering patients...");
    return patients.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <div className="patients-page">
      <h2>🧑‍⚕️ Patients</h2>

      {/* <div className="info-box green">
        <strong>Concepts used here:</strong><br />
        useCallback — search handler keeps same function reference<br />
        useMemo — filter only runs when search changes<br />
        React.memo — PatientCard skips re-render if props unchanged
      </div> */}

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search patient by name..."
          value={search}
          onChange={handleSearch}
          className="search-input"
        />
        <button onClick={handleClick} className="rerender-btn">
          🔄 Re-render ({count})
        </button>
      </div>

      <p className="patients-meta">
        Showing {filteredPatients.length} of {patients.length} patients
        — click Re-render and watch console (PatientCard won't re-render!)
      </p>

      <div className="patient-list">
        {filteredPatients.map((patient) => (
          <PatientCard key={patient.id} patient={patient} />
        ))}
      </div>

      {filteredPatients.length === 0 && (
        <div className="no-results">😕 No patients found</div>
      )}
    </div>
  );
}

export default Patients;
