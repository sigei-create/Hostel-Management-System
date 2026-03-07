import React from "react";

const DashboardSummary = ({ summary }) => {
  return (
    <div className="row my-4">
      {/* Total Students */}
      <div className="col-md-3">
        <div className="card text-center shadow-sm border-primary">
          <div className="card-body text-primary">
            <i className="bi bi-people-fill display-5"></i>
            <h5 className="mt-2">Total Students</h5>
            <p className="h4">{summary?.totalStudents ?? 0}</p>
          </div>
        </div>
      </div>

      {/* Occupied Rooms */}
      <div className="col-md-3">
        <div className="card text-center shadow-sm border-danger">
          <div className="card-body text-danger">
            <i className="bi bi-door-closed-fill display-5"></i>
            <h5 className="mt-2">Occupied Rooms</h5>
            <p className="h4">{summary?.occupiedRooms ?? 0}</p>
          </div>
        </div>
      </div>

      {/* Available Rooms */}
      <div className="col-md-3">
        <div className="card text-center shadow-sm border-success">
          <div className="card-body text-success">
            <i className="bi bi-door-open-fill display-5"></i>
            <h5 className="mt-2">Available Rooms</h5>
            <p className="h4">{summary?.availableRooms ?? 0}</p>
          </div>
        </div>
      </div>

      {/* Pending Payments */}
      <div className="col-md-3">
        <div className="card text-center shadow-sm border-warning">
          <div className="card-body text-warning">
            <i className="bi bi-cash-stack display-5"></i>
            <h5 className="mt-2">Pending Payments</h5>
            <p className="h4">{summary?.pendingPayments ?? 0}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardSummary;


