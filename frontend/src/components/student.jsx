import React, { useState } from "react";
import { Card, Col, Row, Image, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import axios from "axios";

const Student = ({ studentDetails }) => {
  const [roomNo, setRoomNo] = useState(studentDetails.roomNo);

  const applyForRoom = async () => {
    try {
      // ✅ Correct backend path
      const { data } = await axios.post("/api/allocation/allocate", {
        studentId: studentDetails._id,
      });
      alert(data.message); // show success message

      // update room number locally so UI reflects change
      if (data.room) {
        setRoomNo(data.room.roomNo);
      }
    } catch (error) {
      alert(error.response?.data?.message || "Error applying for room");
    }
  };

  return (
    <Card className="my-3 p-3 rounded shadow-sm">
      <Link to={`/student/${studentDetails._id}`}>
        <Image src={studentDetails.image} rounded fluid />
      </Link>

      <Card.Body>
        <Link to={`/student/${studentDetails._id}`}>
          <Card.Title as="div">
            <strong>{studentDetails.name}</strong>
          </Card.Title>
        </Link>

        <Row>
          <Col>Room No: {roomNo || "Not allocated"}</Col>
        </Row>
        <Row>
          <Col>Stream: {studentDetails.category}</Col>
        </Row>
        <Card.Text>
          Contact:{" "}
          <a href={`tel:${studentDetails.contact}`}>{studentDetails.contact}</a>
        </Card.Text>

        <Button variant="primary" onClick={applyForRoom}>
          Apply for Room
        </Button>
      </Card.Body>
    </Card>
  );
};

export default Student;


