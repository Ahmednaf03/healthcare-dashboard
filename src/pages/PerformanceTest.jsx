import { useState, useEffect,useRef } from "react";
import api from "../services/api";
import "./PerformanceTest.css";
function PerformanceTest() {
  // click count state
  const [count, setCount] = useState(0);
  // inifinite loop example state
  const [users, setUsers] = useState([]);
  // ref to track renders
const renderCount = useRef(0);

useEffect(() => {
  renderCount.current += 1;
});
// normal function outside useEffect

  const normalFunction = () => {
    console.log("Normal Function Called");
  
  };

  normalFunction(); // this runs on every render


// useEffect with empty dependency array

  useEffect(() => {
    console.log("useEffect Called");
  }, []);

  // un comment me to see infinite loop in action

    //   const fetchUsers = async () => {
    //   const response = await api.get("/users");
    //   setUsers(response.data);
    //   console.log("API Called ");
    // };

    // fetchUsers();
    

 // API call inside useEffect

  useEffect(() => {
    const fetchUsers = async () => {
      const response = await api.get("/users");
      setUsers(response.data);
      console.log("API Called Once");
    };

    fetchUsers();
  }, []);


  return (
   
  <div className="performance-container">
    <div className="performance-card">
      <h2>Performance Test</h2>

      <p className="count-text">Count: {count}</p>
      <p className="count-text">Render Count: {renderCount.current}</p>

      <button onClick={() => setCount(count + 1)}>
        Increase Count
      </button>

      <p className="note">
        Open console to observe behavior closely.
      </p>
    </div>
  </div>
  );
}

export default PerformanceTest;