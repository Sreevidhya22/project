import React, { useState } from "react";
import { Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import ThreadCard from "./ThreadCard";
import NewThreadForm from "./NewThreadForm";

function Community() {
  const [threads, setThreads] = useState([
    {
      id: 1,
      title: "Tips for puppy training",
      author: "Alice",
      comments: 3,
      date: "2025-10-01",
    },
    {
      id: 2,
      title: "Best dog food brands",
      author: "Bob",
      comments: 5,
      date: "2025-10-03",
    },
  ]);

  const navigate = useNavigate();

  return (
    <div
      style={{
        padding: "20px",
        maxWidth: "900px",
        margin: "40px auto",
        backgroundColor: "#e6e6fa", // light lavender
        color: "#333",               // dark text for readability
        borderRadius: "10px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
      }}
    >
      <h1 style={{ textAlign: "center", marginBottom: "30px", color: "#6a0dad" }}>
        Community Forum
      </h1>

      <NewThreadForm setThreads={setThreads} />

      <div style={{ marginTop: "20px" }}>
        {threads.map((thread) => (
          <ThreadCard key={thread.id} thread={thread} />
        ))}
      </div>

      {/* Back Button at the bottom */}
      <div style={{ textAlign: "center", marginTop: "30px" }}>
        <Button
          variant="outlined"
          color="secondary"
          onClick={() => navigate("/Home")}
        >
          Back to Home
        </Button>
      </div>
    </div>
  );
}

export default Community;
