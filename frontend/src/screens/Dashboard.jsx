import React, { useEffect } from "react";
import { Container, Row, Col, Spinner, Alert } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import {
  getAdminDashboardSummary,
  getStudentDashboardSummary,
} from "../actions/dashboardActions";
import RoomOccupancyChart from "../components/RoomOccupancyChart";
import PaymentStatusChart from "../components/PaymentStatusChart";

const Dashboard = () => {
  const dispatch = useDispatch();
  const { userInfo } = useSelector((state) => state.userLogin);

  const adminSummaryState = useSelector((state) => state.dashboardSummary);
  const studentSummaryState = useSelector((state) => state.studentSummary);

  const { loading: adminLoading, error: adminError, summary: adminSummary } =
    adminSummaryState;
  const { loading: studentLoading, error: studentError, summary: studentSummary } =
    studentSummaryState;

  useEffect(() => {
    if (userInfo?.isAdmin) {
      dispatch(getAdminDashboardSummary());
    } else {
      dispatch(getStudentDashboardSummary());
    }
  }, [dispatch, userInfo]);

  // Admin counts
  const occupiedCount = adminSummary?.occupiedRooms ?? 0;
  const availableCount = adminSummary?.availableRooms ?? 0;

  return (
    <Container fluid className="mt-4">
      <h1 className="mb-4 text-center">🏠 Hostel Management Dashboard</h1>

      {userInfo?.isAdmin ? (
        adminLoading ? (
          <Spinner animation="border" role="status" />
        ) : adminError ? (
          <Alert variant="danger">{adminError}</Alert>
        ) : (
          <>
            {/* ✅ Admin Summary cards */}
            <Row className="mb-4">
              <Col md={3}>
                <div className="card text-center shadow-sm border-primary">
                  <div className="card-body text-primary">
                    <i className="bi bi-people-fill display-5"></i>
                    <h5 className="mt-2">Total Students</h5>
                    <p className="h4">{adminSummary?.totalStudents ?? 0}</p>
                  </div>
                </div>
              </Col>
              <Col md={3}>
                <div className="card text-center shadow-sm border-danger">
                  <div className="card-body text-danger">
                    <i className="bi bi-door-closed-fill display-5"></i>
                    <h5 className="mt-2">Occupied Rooms</h5>
                    <p className="h4">{occupiedCount}</p>
                  </div>
                </div>
              </Col>
              <Col md={3}>
                <div className="card text-center shadow-sm border-success">
                  <div className="card-body text-success">
                    <i className="bi bi-door-open-fill display-5"></i>
                    <h5 className="mt-2">Available Rooms</h5>
                    <p className="h4">{availableCount}</p>
                  </div>
                </div>
              </Col>
              <Col md={3}>
                <div className="card text-center shadow-sm border-warning">
                  <div className="card-body text-warning">
                    <i className="bi bi-cash-stack display-5"></i>
                    <h5 className="mt-2">Pending Payments</h5>
                    <p className="h4">{adminSummary?.pendingPayments ?? 0}</p>
                  </div>
                </div>
              </Col>
            </Row>

            {/* ✅ Charts */}
            <Row>
              <Col md={6}>
                <RoomOccupancyChart
                  occupied={occupiedCount}
                  available={availableCount}
                />
              </Col>
              <Col md={6}>
                <PaymentStatusChart
                  paid={adminSummary?.paidPayments ?? 0}
                  pending={adminSummary?.pendingPayments ?? 0}
                />
              </Col>
            </Row>
          </>
        )
      ) : studentLoading ? (
        <Spinner animation="border" role="status" />
      ) : studentError ? (
        <Alert variant="danger">{studentError}</Alert>
      ) : (
        <>
          {/* ✅ Student Summary */}
          <Row className="mb-4">
            <Col md={4}>
              <div className="card text-center shadow-sm border-primary">
                <div className="card-body text-primary">
                  <i className="bi bi-person-fill display-5"></i>
                  <h5 className="mt-2">Name</h5>
                  <p className="h4">{studentSummary?.name}</p>
                </div>
              </div>
            </Col>
            <Col md={4}>
              <div className="card text-center shadow-sm border-success">
                <div className="card-body text-success">
                  <i className="bi bi-door-open-fill display-5"></i>
                  <h5 className="mt-2">Room No</h5>
                  <p className="h4">{studentSummary?.roomNo ?? "N/A"}</p>
                </div>
              </div>
            </Col>
            <Col md={4}>
              <div className="card text-center shadow-sm border-warning">
                <div className="card-body text-warning">
                  <i className="bi bi-cash-stack display-5"></i>
                  <h5 className="mt-2">Payment Status</h5>
                  <p className="h4">{studentSummary?.paymentStatus ?? "N/A"}</p>
                </div>
              </div>
            </Col>
          </Row>
        </>
      )}
    </Container>
  );
};

export default Dashboard;









