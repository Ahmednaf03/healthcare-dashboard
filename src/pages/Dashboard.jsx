import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { PatientContext } from "../context/PatientContext";
import api from "../services/api";
import "./Dashboard.css";
import toast, { ToastIcon } from "react-hot-toast";
function Dashboard() {
  // patient context 
  const { patient } = useContext(PatientContext);
  // navigate for login and route protection
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Route protection
  useEffect(() => {
    if (!patient) {
      // ToastIcon.error("Please login to view dashboard");
      toast.error("Please login to view dashboard");
      navigate("/login");
    }
  }, [patient, navigate]);


  // API Call
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await api.get("/users");
        // un comment me to simulate slow API and see loading state
        // await new Promise(resolve => setTimeout(resolve, 10000));
        setUsers(response.data);
      } catch (error) {
        console.error("Error fetching users", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  return (
    <div className="dashboard-container">
      <h2>Patient Appointments</h2>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="patient-grid">
          {users.map((user) => (
            <div key={user.id} className="patient-card">
              <h4>{user.name}</h4>
              <p>{user.email}</p>
              <p>{user.phone}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;