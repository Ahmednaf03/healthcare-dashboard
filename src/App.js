
import { useState, useEffect, useContext } from "react";
import { ThemeContext } from './context/ThemeContext';
import { Route,Routes, } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Patients from './pages/Patients';
import PatientDetails from './pages/PatientDetails';
import Navbar from "./components/Navbar";
import PerformanceTest from "./pages/PerformanceTest";
import { Toaster } from "react-hot-toast";
function App() {
   const { dark, toggleTheme } = useContext(ThemeContext);
  return (
    <div className="App">
      <Navbar />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/patients" element={<Patients />} />
        <Route path="/patient-details/:id" element={<PatientDetails />} />
        <Route path="/performance-test" element={<PerformanceTest />} /> 
      </Routes>
      <Toaster
     position="top-center"
     reverseOrder={false}
      toastOptions={{
    style: {
      background: dark ? "#1e293b" : "#ffffff",
      color: dark ? "#fff" : "#000",
    },
  }}
      />
    </div>
  );
}

export default App;
