// app/page.js
"use client";

import { useEffect, useState } from "react";
import AddLinkForm from "@/components/AddLinkForm";

export default function Page() {
  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchLinks() {
    setLoading(true);
    const res = await fetch("/api/links");
    const data = await res.json();
    setLinks(data.links || []);
    setLoading(false);
  }

  useEffect(() => {
    fetchLinks();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>TinyLink Dashboard</h1>

      <AddLinkForm onCreated={fetchLinks} />

      {loading ? (
        <p>Loading...</p>
      ) : links.length === 0 ? (
        <p>No links yet</p>
      ) : (
        <pre>{JSON.stringify(links, null, 2)}</pre>
      )}
    </div>
  );
}
