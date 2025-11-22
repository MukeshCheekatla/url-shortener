"use client";

import { useEffect, useState } from "react";
import AddLinkForm from "@/components/AddLinkForm";
import LinkTable from "@/components/LinkTable";

export default function HomePage() {
  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchLinks() {
    setLoading(true);

    const res = await fetch("/api/links");
    const data = await res.json();

    // FIX: normalize API response
    const normalized = Array.isArray(data) ? data : data.links || [];

    setLinks(normalized);
    setLoading(false);
  }

  async function handleDelete(code) {
    await fetch(`/api/links/${code}`, { method: "DELETE" });
    fetchLinks();
  }

  useEffect(() => {
  async function load() {
    await fetchLinks();
  }
  load();
}, []);


  return (
    <div style={{ padding: "20px" }}>
      <h1>TinyLink Dashboard</h1>

      <AddLinkForm onCreated={fetchLinks} />

      {loading ? (
        <p>Loading...</p>
      ) : links.length === 0 ? (
        <p>No links found</p>
      ) : (
        <LinkTable links={links} onDelete={handleDelete} />
      )}
    </div>
  );
}
