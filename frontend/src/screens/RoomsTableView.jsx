import React, { useEffect } from "react";
import { Table, Spinner, Alert } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { listRooms } from "../actions/roomActions";

const RoomsTableView = () => {
  const dispatch = useDispatch();
  const roomList = useSelector((state) => state.roomList);
  const { loading, error, rooms } = roomList;

  useEffect(() => {
    dispatch(listRooms());
  }, [dispatch]);

  return (
    <div className="mt-4">
      <h2 className="mb-3">Rooms</h2>
      {loading ? (
        <Spinner animation="border" role="status" />
      ) : error ? (
        <Alert variant="danger">{error}</Alert>
      ) : (
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>Room No</th>
              <th>Capacity</th>
              <th>Occupied</th>
            </tr>
          </thead>
          <tbody>
            {rooms.map((room) => (
              <tr key={room._id}>
                <td>{room.roomNo}</td>
                <td>{room.capacity}</td>
                <td>{room.occupied ? "Yes" : "No"}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </div>
  );
};

export default RoomsTableView;


