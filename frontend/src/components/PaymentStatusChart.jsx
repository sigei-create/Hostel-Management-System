import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

// Register chart.js components
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const PaymentStatusChart = ({ paid, pending }) => {
  const data = {
    labels: ["Paid", "Pending"],
    datasets: [
      {
        label: "Payments",
        data: [paid, pending],
        backgroundColor: ["#28a745", "#ffc107"], // green for paid, yellow for pending
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
      title: { display: true, text: "Payment Status" },
    },
  };

  return (
    <div className="my-4">
      <Bar data={data} options={options} />
    </div>
  );
};

export default PaymentStatusChart;

