import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { PatientContext } from "../context/PatientContext";
import api from "../services/api";
import "./Patients.css";
import toast from "react-hot-toast";
function Patients() {
  // logged n patient value
  const { patient } = useContext(PatientContext);
  const navigate = useNavigate();
 // state for patients list and loading
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);

  // Route protection
  useEffect(() => {
    toast.error("Please login to view patients");
    if (!patient) navigate("/login");
  }, [patient, navigate]);

  // API fetch
  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const response = await api.get("/users");
        setPatients(response.data);
      } catch (error) {
        console.error("Error fetching patients", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPatients();
  }, []);

  const handleView = (id) => {
    navigate(`/patient-details/${id}`);
  };

  return (
<div className="performance-container">
  <div className="patients-grid">
    {patients.map((p) => (
      <div key={p.id} className="patient-card">
        <h3>{p.name}</h3>
        <p>{p.email}</p>

        <button onClick={() => handleView(p.id)}>
          View Details
        </button>
      </div>
    ))}
  </div>
</div>
  );
}

export default Patients;