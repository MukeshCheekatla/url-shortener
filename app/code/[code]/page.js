import Link from "next/link";

async function fetchStats(code) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/links/${code}`, {
    cache: "no-store",
  });

  if (!res.ok) return null;
  return res.json();
}

export default async function StatsPage({ params }) {
  const { code } = await params;
  const data = await fetchStats(code);

  if (!data) {
    return (
      <div style={{ padding: "20px" }}>
        <h1>Stats Not Found</h1>
        <p>No link exists with code: <b>{code}</b></p>
        <Link href="/">Back</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Stats for: {code}</h1>

      <p><b>Target URL:</b> {data.target_url}</p>
      <p><b>Total Clicks:</b> {data.click_count}</p>
      <p>
        <b>Last Clicked:</b>{" "}
        {data.last_clicked_at ? new Date(data.last_clicked_at).toLocaleString() : "Never"}
      </p>
      <p><b>Created:</b> {new Date(data.created_at).toLocaleString()}</p>

      <br />
      <Link href="/">Back to Dashboard</Link>
    </div>
  );
}
