import { useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { PatientContext } from "../context/PatientContext";
import { ThemeContext } from "../context/ThemeContext";
import "./Navbar.css";
function Navbar() {
  const { patient, setPatient } = useContext(PatientContext);
  const { dark, toggleTheme } = useContext(ThemeContext);
  //navigate for logout
  const navigate = useNavigate();

  const handleLogout = () => {
    setPatient(null);
    navigate("/login");
  };




  return (
    <nav  className="navbar" >
      <div className="nav-left">
        <h2>HealthBook</h2>
      </div>

      <div className="nav-center" >
        <Link to="/dashboard" >Dashboard</Link>
        <Link to="/patients" >Patients</Link>
        <Link to="/performance-test" >Performance</Link>
      </div>

      <div className="nav-right">
        <span>Welcome: {patient === null ? "Guest" : patient.name}</span>
        <button onClick={toggleTheme}>Theme</button>
        <button onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
}

export default Navbar;