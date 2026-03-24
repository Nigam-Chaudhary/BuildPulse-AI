import { useState } from "react";
import { Bar } from "react-chartjs-2";

// Chart setup
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function App() {
  const [data, setData] = useState(null);

  const handleUpload = async (e) => {
    const file = e.target.files[0];

    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("http://127.0.0.1:5000/analyze", {
      method: "POST",
      body: formData
    });

    const result = await res.json();
    setData(result);
  };

  const chartData = data && {
    labels: data.steps.map((s) => s.name),
    datasets: [
      {
        label: "Build Time (seconds)",
        data: data.steps.map((s) => s.time),
        backgroundColor: "#38bdf8"
      }
    ]
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>BuildPulse AI</h1>

      <input type="file" onChange={handleUpload} />

      {data && (
        <>
          <h2>Bottleneck: {data.bottleneck.name}</h2>
          <p>{data.suggestion}</p>

          <div style={{ width: "600px" }}>
            <Bar data={chartData} />
          </div>
        </>
      )}
    </div>
  );
}