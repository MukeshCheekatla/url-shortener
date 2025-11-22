import Link from "next/link";

async function fetchStats(code) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/links/${code}`, { cache: "no-store" });
  if (!res.ok) return null;
  return res.json();
}

export default async function StatsPage({ params }) {
  const { code } = params;
  const data = await fetchStats(code);

  if (!data) {
    return (
      <div className="card p-5">
        <p className="text-red-600">Link not found.</p>
        <Link href="/" className="text-blue-600 underline mt-4 block">Back</Link>
      </div>
    );
  }

  const shortUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/${code}`;

  return (
    <div className="card p-5 space-y-4">
      <div>
        <h1 className="text-xl font-semibold text-slate-900">Stats — {code}</h1>
        <p className="text-sm text-slate-600">Analytics for this short link</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-4 border rounded bg-white">
          <div className="text-sm text-slate-500">Short URL</div>
          <div className="flex items-center gap-3 mt-2">
            <a href={shortUrl} className="text-blue-600 underline">{shortUrl}</a>
            <button
              onClick={async () => { await navigator.clipboard.writeText(shortUrl); }}
              className="text-sm text-slate-600 hover:text-slate-800"
            >
              Copy
            </button>
          </div>
        </div>

        <div className="p-4 border rounded bg-white">
          <div className="text-sm text-slate-500">Target URL</div>
          <div className="mt-2">
            <a href={data.target_url} className="text-blue-600 underline">{data.target_url}</a>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 border rounded bg-white">
          <div className="text-sm text-slate-500">Total Clicks</div>
          <div className="mt-2 text-lg font-medium">{data.click_count}</div>
        </div>

        <div className="p-4 border rounded bg-white">
          <div className="text-sm text-slate-500">Last Clicked</div>
          <div className="mt-2">{data.last_clicked_at || "Never"}</div>
        </div>

        <div className="p-4 border rounded bg-white">
          <div className="text-sm text-slate-500">Created</div>
          <div className="mt-2">{data.created_at}</div>
        </div>
      </div>

      <Link href="/" className="text-blue-600 underline">Back to dashboard</Link>
    </div>
  );
}
