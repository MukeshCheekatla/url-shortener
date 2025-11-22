"use client";

import { useEffect, useState } from "react";
import AddLinkForm from "@/components/AddLinkForm";
import LinkTable from "@/components/LinkTable";

export default function HomePage() {
  const [links, setLinks] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function fetchLinks() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/links");
      if (!res.ok) throw new Error("Failed to load");
      const data = await res.json();
      setLinks(Array.isArray(data) ? data : data.links || []);
    } catch (err) {
      setError("Failed to load links.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchLinks();
  }, []);

  const filtered = links.filter((l) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      l.code.toLowerCase().includes(q) ||
      (l.target_url && l.target_url.toLowerCase().includes(q))
    );
  });

  const handleDelete = async (code) => {
    if (!confirm(`Delete ${code}? This cannot be undone.`)) return;
    await fetch(`/api/links/${code}`, { method: "DELETE" });
    fetchLinks();
  };

  return (
    <div className="space-y-6">
      <div className="card p-5">
        <h1 className="text-lg font-semibold text-slate-900 mb-2">TinyLink Dashboard</h1>
        <p className="text-sm text-slate-600">Shorten URLs, view analytics, and manage links.</p>
      </div>

      <AddLinkForm onCreated={fetchLinks} />

      <div className="card p-4 flex items-center gap-3">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by code or URL..."
          className="flex-1 border border-slate-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button onClick={() => setQuery("")} className="btn btn-ghost">Clear</button>
      </div>

      <div className="card p-4">
        {loading ? (
          <p className="text-slate-600">Loading links...</p>
        ) : error ? (
          <p className="text-red-600">{error}</p>
        ) : filtered.length === 0 ? (
          <p className="text-slate-600">No links found. Add one above.</p>
        ) : (
          <LinkTable links={filtered} onDelete={handleDelete} />
        )}
      </div>
    </div>
  );
}
