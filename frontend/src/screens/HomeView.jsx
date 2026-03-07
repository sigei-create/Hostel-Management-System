import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import DashboardSummary from "../components/DashboardSummary";
import RoomOccupancyChart from "../components/RoomOccupancyChart";
import PaymentStatusChart from "../components/PaymentStatusChart";
import axios from "axios";

const HomeView = ({ match, history }) => {
  const [summary, setSummary] = useState({});
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const { data } = await axios.get("/api/dashboard/summary");
        setSummary(data);
      } catch (error) {
        console.error("Error fetching summary:", error);
      }
    };
    fetchSummary();
  }, []);

  return (
    <div className="container">
      <h2 className="my-3">Dashboard</h2>

      {/* ✅ Pass summary as a prop */}
      <DashboardSummary summary={summary} />

      {summary.occupiedRooms !== undefined && summary.availableRooms !== undefined && (
        <RoomOccupancyChart
          occupied={summary.occupiedRooms}
          available={summary.availableRooms}
        />
      )}

      {summary.paidPayments !== undefined && summary.pendingPayments !== undefined && (
        <PaymentStatusChart
          paid={summary.paidPayments}
          pending={summary.pendingPayments}
        />
      )}

      {/* Existing student listing code continues here */}
    </div>
  );
};

export default HomeView;


