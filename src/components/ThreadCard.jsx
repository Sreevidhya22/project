import React from "react";

function ThreadCard({ thread }) {
  return (
    <div
      style={{
        backgroundColor: "#ffc0cb",   // light pink card
        color: "#333",
        borderRadius: "8px",
        padding: "15px",
        marginBottom: "10px",
        transition: "0.3s",
        cursor: "pointer",
      }}
      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "#ffb6c1"} // hover lighter pink
      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "#ffc0cb"}
    >
      <h3>{thread.title}</h3>
      <p>
        By <strong>{thread.author}</strong> | {thread.comments} comments | {thread.date}
      </p>
    </div>
  );
}

export default ThreadCard;
