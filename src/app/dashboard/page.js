import Link from "next/link";

export default function DashboardLayout({ children }) {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {/* Left Sidebar */}
      <aside
        style={{
          width: "220px",
          padding: "20px",
          borderRight: "1px solid #ddd",
        }}
      >
        <h2>My Dashboard</h2>
        <nav
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            marginTop: "20px",
          }}
        >
          <Link href="/dashboard">Overview</Link>
          <Link href="/dashboard/settings">Settings</Link>
          <Link href="/">← Back to Home</Link>
        </nav>
      </aside>

      {/* Main Content Area (yahan page.js render hoga) */}
      <main style={{ flex: 1, padding: "24px" }}>{children}</main>
    </div>
  );
}
