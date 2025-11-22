"use client";

import { useState } from "react";

const CODE_RE = /^[A-Za-z0-9]{6,8}$/;

export default function AddLinkForm({ onCreated }) {
  const [url, setUrl] = useState("");
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [urlError, setUrlError] = useState("");
  const [codeError, setCodeError] = useState("");
  const [success, setSuccess] = useState("");

  function validateUrl(u) {
    try {
      const parsed = new URL(u);
      return parsed.protocol === "http:" || parsed.protocol === "https:";
    } catch {
      return false;
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setUrlError("");
    setCodeError("");
    setSuccess("");

    if (!validateUrl(url)) {
      setUrlError("Enter a valid http:// or https:// URL.");
      return;
    }
    if (code && !CODE_RE.test(code)) {
      setCodeError("Custom code must be 6–8 letters/numbers.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/links", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, code }),
      });
      const data = await res.json();
      if (!res.ok) {
        const msg = data?.error || "Failed to create link.";
        // show on appropriate field
        if (res.status === 409) setCodeError(msg);
        else setUrlError(msg);
        return;
      }

      setSuccess("Link created successfully.");
      setUrl("");
      setCode("");
      onCreated && onCreated();
      // clear success after 2.5s
      setTimeout(() => setSuccess(""), 2500);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card p-5 space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-700">Enter URL</label>
        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://example.com/page"
          className="mt-1 block w-full border border-slate-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          aria-invalid={!!urlError}
        />
        {urlError && <p className="text-sm text-red-600 mt-1">{urlError}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700">Custom code (optional)</label>
        <input
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="6–8 characters A-Z 0-9"
          className="mt-1 block w-full border border-slate-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          aria-invalid={!!codeError}
        />
        {codeError && <p className="text-sm text-red-600 mt-1">{codeError}</p>}
      </div>

      <div className="flex items-center space-x-3">
        <button
          type="submit"
          disabled={loading}
          className={`btn btn-primary ${loading ? "opacity-60 cursor-not-allowed" : "cursor-pointer"}`}
        >
          {loading ? "Creating..." : "Add Link"}
        </button>

        <button
          type="button"
          onClick={() => { setUrl(""); setCode(""); setUrlError(""); setCodeError(""); setSuccess(""); }}
          className="btn btn-ghost px-3 py-2 rounded-md"
        >
          Reset
        </button>

        {success && <div className="text-sm text-green-700">{success}</div>}
      </div>
    </form>
  );
}
