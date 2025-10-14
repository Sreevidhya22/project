import React, { useState } from "react";

function NewThreadForm({ setThreads }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !author) return;

    const newThread = {
      id: Date.now(),
      title,
      author,
      comments: 0,
      date: new Date().toISOString().split("T")[0],
    };

    setThreads(prev => [newThread, ...prev]);
    setTitle("");
    setAuthor("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Thread title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ padding: "8px", width: "60%", marginRight: "10px" }}
      />
      <input
        type="text"
        placeholder="Your name"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        style={{ padding: "8px", width: "20%", marginRight: "10px" }}
      />
      <button type="submit" style={{ padding: "8px 12px" }}>
        Post
      </button>
    </form>
  );
}

export default NewThreadForm;
