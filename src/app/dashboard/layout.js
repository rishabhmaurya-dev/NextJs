export default function DashboardLayout({ children }) {
  return (
    <div style={{ display: "flex", gap: "20px" }}>
      <aside>
        <h3>Dashboard Menu</h3>
        <p>Overview | Profile | Settings</p>
      </aside>

      <section>{children}</section>
    </div>
  );
}
