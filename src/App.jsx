import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [odometer, setOdometer] = useState("");
  const [fuel, setFuel] = useState("");
  const [logs, setLogs] = useState([]);

  const fetchLogs = async () => {
    try {
      const res = await fetch("http://localhost:5000/logs");
      const data = await res.json();
      setLogs(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  const addLog = async () => {
    if (!odometer || !fuel) {
      alert("Please enter Odometer and Fuel values");
      return;
    }

    await fetch("http://localhost:5000/add", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        odometer: Number(odometer),
        fuel: Number(fuel),
      }),
    });

    setOdometer("");
    setFuel("");

    fetchLogs();
  };

  return (
    <div className="container">
      <h1>Vehicle Fuel Log</h1>

      <input
        type="number"
        placeholder="Enter Odometer Reading"
        value={odometer}
        onChange={(e) => setOdometer(e.target.value)}
      />

      <input
        type="number"
        placeholder="Fuel Filled (Liters)"
        value={fuel}
        onChange={(e) => setFuel(e.target.value)}
      />

      <button onClick={addLog}>Add Entry</button>

      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Odometer (km)</th>
            <th>Fuel (L)</th>
            <th>Mileage (km/l)</th>
          </tr>
        </thead>

        <tbody>
          {logs.map((log, index) => (
            <tr key={log._id}>
              <td>{index + 1}</td>
              <td>{log.odometer}</td>
              <td>{log.fuel}</td>
              <td>{Number(log.mileage).toFixed(2)} km/l</td>
            </tr>
          ))}
        </tbody>
        
      </table>
    </div>
  );
}

export default App;