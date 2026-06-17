import { memo } from "react";
import "./PatientCard.css";

// React.memo() — skips re-render if patient prop hasn't changed
const PatientCard = memo(({ patient }) => {
  console.log("PatientCard rendered:", patient.name);

  return (
    <div className="patient-card">
      <div>
        <div className="patient-name">👤 {patient.name}</div>
        <div className="patient-age">Age: {patient.age}</div>
      </div>
      <span className="disease-badge">{patient.disease}</span>
    </div>
  );
});

export default PatientCard;
