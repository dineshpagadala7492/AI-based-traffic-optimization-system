import { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

function App() {
  const [data, setData] = useState(null);
  const [time, setTime] = useState(new Date());

  // ⏰ Clock
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // 🌐 Fetch API
  useEffect(() => {
    const fetchData = () => {
      fetch("http://127.0.0.1:8000/traffic/live")
        .then((res) => res.json())
        .then((json) => setData(json))
        .catch((err) => console.error(err));
    };

    fetchData();
    const interval = setInterval(fetchData, 3000);
    return () => clearInterval(interval);
  }, []);

  // 🚦 Traffic Level
  const getLevel = (count) => {
    if (count > 40) return { label: "HIGH", color: "#ff3b3b" };
    if (count > 20) return { label: "MEDIUM", color: "#ffd93b" };
    return { label: "LOW", color: "#3bff7a" };
  };

  // 📊 Chart Data
  const chartData = data && {
    labels: Object.keys(data.lanes),
    datasets: [
      {
        label: "Vehicles",
        data: Object.values(data.lanes).map((l) => l.vehicle_count),
        backgroundColor: ["#38bdf8", "#facc15", "#f87171", "#4ade80"],
        borderRadius: 10,
      },
    ],
  };

  return (
    <div style={{
      background: "#020617",
      color: "white",
      minHeight: "100vh",
      padding: "20px"
    }}>

      {/* TITLE */}
      <h1 style={{ textAlign: "center", fontSize: "42px" }}>
        🚦 AI Traffic Flow Optimization System
      </h1>

      <p style={{ textAlign: "center", color: "#38bdf8" }}>
        {time.toLocaleTimeString()}
      </p>

      <p style={{ textAlign: "center", color: "gray" }}>
        Live updating every 3 seconds...
      </p>

      {/* 🎥 VIDEO GRID */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "20px",
        marginTop: "20px"
      }}>
        {[1, 2, 3, 4].map(i => (
          <div key={i} style={{
            borderRadius: "15px",
            overflow: "hidden",
            border: "2px solid #0ea5e9",
            boxShadow: "0 0 25px #0ea5e9"
          }}>
            <video
              src={`/videos/lane${i}.mp4`}
              autoPlay
              loop
              muted
              style={{ width: "100%" }}
            />
            <p style={{ padding: "5px" }}>Lane {i}</p>
          </div>
        ))}
      </div>

      {/* 🚗 TRAFFIC CARDS */}
      {data && (
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: "20px",
          marginTop: "30px"
        }}>
          {Object.entries(data.lanes).map(([lane, info]) => {
            const level = getLevel(info.vehicle_count);

            return (
              <div key={lane} style={{
                background: "#0f172a",
                padding: "20px",
                borderRadius: "20px",
                textAlign: "center",
                boxShadow: `0 0 25px ${level.color}`
              }}>
                <h2>{lane}</h2>
                <h3 style={{ color: level.color }}>{level.label}</h3>
                <h1 style={{ fontSize: "40px" }}>
                  {info.vehicle_count}
                </h1>

                <p>🚀 {info.avg_speed} km/h</p>
                <p>⏱ {info.waiting_time}s</p>
              </div>
            );
          })}
        </div>
      )}

      {/* 📊 CHART */}
      {data && (
        <div style={{
          marginTop: "40px",
          background: "#0f172a",
          padding: "20px",
          borderRadius: "20px",
          boxShadow: "0 0 25px #38bdf8"
        }}>
          <h2 style={{ textAlign: "center" }}>📊 Traffic Density</h2>
          <Bar data={chartData} />
        </div>
      )}

      {/* 🚦 SIGNAL */}
      {data && (
        <div style={{
          marginTop: "30px",
          background: "#064e3b",
          padding: "20px",
          borderRadius: "20px",
          textAlign: "center",
          boxShadow: "0 0 30px green"
        }}>
          <h2>🟢 Green Signal</h2>
          <h1>{data.decision.green_signal}</h1>

          <h3 style={{ color: "#38bdf8" }}>
            Mode: {data.decision.mode}
          </h3>

          <p>
            Priority: {data.decision.priority_order?.join(" → ")}
          </p>
        </div>
      )}

      {/* 🚨 ACCIDENT */}
      {data?.accident && (
        <div style={{
          marginTop: "20px",
          background: "#7f1d1d",
          padding: "20px",
          borderRadius: "20px",
          textAlign: "center",
          boxShadow: "0 0 30px red"
        }}>
          <h2>🚨 EMERGENCY</h2>
          <h3>Accident in {data.accident}</h3>
        </div>
      )}

    </div>
  );
}

export default App;