"use client";

import { useState } from "react";

export default function LinkTable({ links, onDelete }) {
  const [copied, setCopied] = useState(null);
  const base = process.env.NEXT_PUBLIC_BASE_URL || "";

  async function handleCopy(short) {
    try {
      await navigator.clipboard.writeText(`${base}/${short}`);
      setCopied(short);
      setTimeout(() => setCopied(null), 2000);
    } catch {
      // ignore
    }
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full table-auto border-collapse">
        <thead className="text-left">
          <tr>
            <th className="p-3 border-b text-sm font-medium text-slate-600">Code</th>
            <th className="p-3 border-b text-sm font-medium text-slate-600">Target URL</th>
            <th className="p-3 border-b text-sm font-medium text-slate-600">Clicks</th>
            <th className="p-3 border-b text-sm font-medium text-slate-600">Last Clicked</th>
            <th className="p-3 border-b text-sm font-medium text-slate-600">Actions</th>
          </tr>
        </thead>

        <tbody>
          {links.map((link) => (
            <tr key={link.code} className="table-row-hover">
              <td className="p-3 align-top border-b">
                <div className="flex items-center">
                  <div className="font-medium text-slate-800">{link.code}</div>
                  <button
                    onClick={() => handleCopy(link.code)}
                    className="ml-3 text-sm text-slate-500 hover:text-slate-700 cursor-pointer"
                    title="Copy short URL"
                  >
                    Copy
                  </button>
                  {copied === link.code && <span className="copy-feedback">Copied</span>}
                </div>
              </td>

              <td className="p-3 align-top border-b">
                <div className="truncate-200 text-slate-700">{link.target_url}</div>
              </td>

              <td className="p-3 align-top border-b text-slate-700">{link.click_count}</td>

              <td className="p-3 align-top border-b text-slate-700">
                {link.last_clicked_at ? new Date(link.last_clicked_at).toLocaleString() : "Never"}
              </td>

              <td className="p-3 align-top border-b">
                <div className="flex items-center gap-3">
                  <a
                    href={`/code/${link.code}`}
                    className="text-sm text-blue-600 hover:underline"
                  >
                    Stats
                  </a>

                  <button
                    onClick={() => onDelete(link.code)}
                    className="text-sm text-red-600 hover:underline cursor-pointer"
                    title="Delete link"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
