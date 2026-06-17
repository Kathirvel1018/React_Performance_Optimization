import { doctors } from "../data/dummyData";
import "./Doctors.css";

function Doctors() {
  console.log("Doctors page rendered");

  return (
    <div className="doctors-page">
      <h2>👨‍⚕️ Doctors</h2>

      <div className="info-box blue">
        <strong>Lazy Loaded!</strong><br />
        This page loads using React.lazy() + Suspense.
        It only downloads when you navigate here — not on initial page load!
      </div>

      <div className="doctor-list">
        {doctors.map((doc) => (
          <div key={doc.id} className="doctor-card">
            <div>
              <div className="doctor-name">{doc.name}</div>
              <div className="doctor-specialty">🩺 {doc.specialty}</div>
            </div>
            <span className="experience-badge">{doc.experience}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Doctors;
