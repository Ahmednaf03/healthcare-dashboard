import { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { PatientContext } from "../context/PatientContext";
import api from "../services/api";
import "./PatientDetails.css";
import toast from "react-hot-toast";

function PatientDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { patient } = useContext(PatientContext);

  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  // Route protection
  useEffect(() => {
    if (!patient){ 
      toast.error("Please login to view patient details");
      navigate("/login");}
  }, [patient, navigate]);

  // Fetch by ID
  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const response = await api.get(`/users/${id}`);
        setDetails(response.data);
      } catch (error) {
        console.error("Error fetching details", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id]);
  // loading and error states
  if (loading) return <p style={{ padding: "40px" }}>Loading...</p>;

  if (!details) return <p style={{ padding: "40px" }}>No data found.</p>;

  return (
<div className="performance-container">
  <div className="performance-card">
    <h2>Patient Details</h2>

    <h3 className="patient-name">{details.name}</h3>

    <div className="detail-row">
      <strong>Email:</strong> {details.email}
    </div>

    <div className="detail-row">
      <strong>Phone:</strong> {details.phone}
    </div>

    <div className="detail-row">
      <strong>Address:</strong> {details.address.street}, {details.address.city}
    </div>

    <button onClick={() => navigate("/dashboard")}>
      Back to Dashboard
    </button>
  </div>
</div>
  );
}

export default PatientDetails;