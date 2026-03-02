import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { PatientContext } from "../context/PatientContext";
import "./Login.css";
import toast from "react-hot-toast";
function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

// context value to set patient on login
  const { setPatient } = useContext(PatientContext);
  // navigate for redirecting to dashboard on successful login
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error("Please fill in all fields");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      toast.error("Please enter a valid email");
      return;
    }

    if(!/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).{6,}$/.test(password)) {
      toast.error("Password must be at least 6 characters long and include at least one uppercase letter, one lowercase letter, and one number.");
      return;

    }
    // on success mimic setting patient data and redirecting to dashboard
    if (email === "patient@test.com" && password === "Najccw21") {
      setPatient({
        name: "John",
        email: email,
      });
      toast.success("Login successful");
      navigate("/dashboard");
    } else {
      toast.error("Invalid email or password");
    }
  };

  
    return (
  <div className="performance-container">
    <div className="performance-card">
      <h2>Login</h2>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      {/* {error && <p className="error-text">{error}</p>} */}

      <button type="submit" onClick={handleLogin}>
        Login
      </button>
    </div>
  </div>
);

}

export default Login;