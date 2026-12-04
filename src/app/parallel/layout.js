export default function DashboardLayout({ children, users, revenue }) {
  return (
    <div>
      {/* Main dashboard page (children) */}
      <div>{children}</div>

      {/* Dono parallel routes side-by-side render honge */}
      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        <section style={{ flex: 1, border: "1px solid #ccc", padding: "16px" }}>
          {users}
        </section>
        <section style={{ flex: 1, border: "1px solid #ccc", padding: "16px" }}>
          {revenue}
        </section>
      </div>
    </div>
  );
}
