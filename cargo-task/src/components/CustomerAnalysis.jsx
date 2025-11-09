import React from "react";
import { Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
  Title,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend, Title);

const CustomerAnalysis = () => {
  const barData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May"],
    datasets: [
      {
        label: "New Customers",
        data: [12, 19, 8, 10, 7],
        backgroundColor: "rgba(75,192,192,0.7)",
      },
      {
        label: "Returning",
        data: [9, 14, 11, 15, 10],
        backgroundColor: "rgba(255,99,132,0.7)",
      },
    ],
  };

  const pieData = {
    labels: ["Social", "Referral", "Direct", "Search"],
    datasets: [
      {
        data: [120, 90, 150, 80],
        backgroundColor: ["#FF6384", "#36A2EB", "#FFCE56", "#4BC0C0"],
      },
    ],
  };

  const options = { responsive: true, plugins: { legend: { position: "top" } } };

  return (
    <div style={{ textAlign: "center", padding: "20px", fontFamily: "Poppins" }}>
      <h2 style={{ color: "#2575fc", marginBottom: "20px" }}>📊 Customer Insights</h2>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
        gap: "25px",
        justifyContent: "center",
      }}>
        <div style={{
          background: "white",
          padding: "20px",
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        }}>
          <h3 style={{ color: "#6a11cb" }}>Customer Growth</h3>
          <Bar data={barData} options={options} />
        </div>

        <div style={{
          background: "white",
          padding: "20px",
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        }}>
          <h3 style={{ color: "#e52e71" }}>Traffic Sources</h3>
          <Pie data={pieData} options={options} />
        </div>
      </div>
    </div>
  );
};

export default CustomerAnalysis;
