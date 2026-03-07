import React from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

// Register chart.js components
ChartJS.register(ArcElement, Tooltip, Legend);

const RoomOccupancyChart = ({ occupied, available }) => {
  const data = {
    labels: ["Occupied Rooms", "Available Rooms"],
    datasets: [
      {
        data: [occupied, available],
        backgroundColor: ["#dc3545", "#28a745"], // red for occupied, green for available
        borderColor: ["#fff", "#fff"],
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "bottom" },
      tooltip: {
        callbacks: {
          label: (context) => {
            const label = context.label || "";
            const value = context.raw;
            return `${label}: ${value}`;
          },
        },
      },
    },
  };

  return (
    <div className="my-4">
      <h5 className="text-center">Room Occupancy</h5>
      <Pie data={data} options={options} />
    </div>
  );
};

export default RoomOccupancyChart;


