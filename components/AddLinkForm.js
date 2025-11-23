"use client";

import { useState, useRef } from "react";

const CODE_RE = /^[A-Za-z0-9]{6,8}$/;

export default function AddLinkForm({ onCreated }) {
  const [url, setUrl] = useState("");
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [urlError, setUrlError] = useState("");
  const [codeError, setCodeError] = useState("");
  const [success, setSuccess] = useState("");
  const urlRef = useRef(null);
  const codeRef = useRef(null);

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
      setUrlError("Please enter a valid URL that starts with http:// or https://.");
      urlRef.current?.focus();
      return;
    }
    if (code && !CODE_RE.test(code)) {
      setCodeError("Custom code must be 6–8 characters (letters or numbers). Example: abc123");
      codeRef.current?.focus();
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
        if (res.status === 409) {
          setCodeError(msg || "This custom code is already taken.");
          codeRef.current?.focus();
        } else {
          setUrlError(msg || "Unable to create link. Please check the URL and try again.");
          urlRef.current?.focus();
        }
        return;
      }

      setSuccess("Link created — you can copy or share it now.");
      setUrl("");
      setCode("");
      onCreated && onCreated();
      // move focus back to URL input and clear success after 3s
      urlRef.current?.focus();
      setTimeout(() => setSuccess(""), 3000);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card p-5 space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-700">Enter URL</label>
        <input
          ref={urlRef}
          value={url}
          onChange={(e) => {
            setUrl(e.target.value);
            if (urlError) setUrlError("");
            if (success) setSuccess("");
          }}
          onBlur={() => {
            if (url && !validateUrl(url)) setUrlError("Please enter a valid URL that starts with http:// or https://.");
          }}
          placeholder="https://example.com/page"
          className="mt-1 block w-full border border-slate-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          aria-invalid={!!urlError}
          aria-describedby={urlError ? "url-error" : undefined}
        />
        {urlError && (
          <p id="url-error" className="text-sm text-red-600 mt-1" role="alert">
            {urlError}
          </p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700">Custom code (optional)</label>
        <input
          ref={codeRef}
          value={code}
          onChange={(e) => {
            setCode(e.target.value);
            if (codeError) setCodeError("");
          }}
          onBlur={() => {
            if (code && !CODE_RE.test(code)) setCodeError("Custom code must be 6–8 characters (letters or numbers). Example: abc123");
          }}
          placeholder="6–8 characters A-Z 0-9"
          className="mt-1 block w-full border border-slate-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          aria-invalid={!!codeError}
          aria-describedby={codeError ? "code-error" : undefined}
        />
        {codeError && (
          <p id="code-error" className="text-sm text-red-600 mt-1" role="alert">
            {codeError}
          </p>
        )}
      </div>

      <div className="flex items-center space-x-3">
        <button
          type="submit"
          disabled={loading}
          aria-busy={loading}
          className={`btn btn-primary ${loading ? "opacity-60 cursor-not-allowed pointer-events-none" : "cursor-pointer"}`}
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

        {success && (
          <div className="text-sm text-green-700" role="status" aria-live="polite">
            {success}
          </div>
        )}
      </div>
    </form>
  );
}
