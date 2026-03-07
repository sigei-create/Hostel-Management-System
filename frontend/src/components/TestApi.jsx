import React, { useEffect, useState } from "react";
import axios from "axios";

function TestApi() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    axios.get("/api/test")
      .then(response => {
        setMessage(response.data);
      })
      .catch(error => {
        console.error("API error:", error);
      });
  }, []);

  return (
    <div>
      <h2>Backend Test</h2>
      <p>{message}</p>
    </div>
  );
}

export default TestApi;
