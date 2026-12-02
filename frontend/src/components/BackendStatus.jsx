
import { useEffect, useState } from "react";
import { checkBackend } from "../services/api";

function BackendStatus() {
  const [status, setStatus] = useState("Checking backend...");

  useEffect(() => {
    checkBackend()
      .then((data) => {
        setStatus("Connected successfully! 🚀");
        console.log("Backend response:", data);
      })
      .catch((error) => {
        setStatus("Backend connection failed ❌");
        console.error(error);
      });
  }, []);

  return (
    <div
      style={{
        padding: "12px",
        margin: "15px",
        background: "#e8f5e9",
        borderRadius: "8px",
        color: "#166534",
        textAlign: "center",
        fontWeight: "bold",
      }}
    >
      Backend Status: {status}
    </div>
  );
}

export default BackendStatus;
