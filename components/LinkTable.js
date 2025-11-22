"use client";

export default function LinkTable({ links, onDelete }) {
  return (
    <table border="1" cellPadding="8" style={{ width: "100%", marginTop: "20px" }}>
      <thead>
        <tr>
          <th>Code</th>
          <th>Target URL</th>
          <th>Clicks</th>
          <th>Last Clicked</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {links.map((link) => (
          <tr key={link.code}>
            <td>{link.code}</td>

            <td style={{
              maxWidth: "300px",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap"
            }}>
              {link.target_url}
            </td>

            <td>{link.click_count}</td>

            <td>
              {link.last_clicked_at
                ? new Date(link.last_clicked_at).toLocaleString()
                : "-"}
            </td>

            <td>
              <button onClick={() => onDelete(link.code)}>
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
