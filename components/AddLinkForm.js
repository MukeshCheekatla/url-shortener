"use client";

import { useState } from "react";

export default function AddLinkForm({ onCreated }) {
  const [url, setUrl] = useState("");
  const [custom, setCustom] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await fetch("/api/links", {
      method: "POST",
      body: JSON.stringify({ url, code: custom }),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.error || "Failed to create");
      setLoading(false);
      return;
    }

    setUrl("");
    setCustom("");
    setLoading(false);

    onCreated(); // refresh list
  }

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Enter URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        required
        style={{ width: "300px", marginRight: "10px" }}
      />

      <input
        type="text"
        placeholder="Custom code (optional)"
        value={custom}
        onChange={(e) => setCustom(e.target.value)}
        style={{ width: "180px", marginRight: "10px" }}
      />

      <button type="submit" disabled={loading}>
        {loading ? "Adding..." : "Add Link"}
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
}
