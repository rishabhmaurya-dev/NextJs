export default function Stats({ stats }) {
  const items = stats || [
    { label: "Total Courses", value: 12 },
    { label: "Completed Lessons", value: 48 },
    { label: "Average Quiz Score", value: "84%" },
    { label: "Certificates Earned", value: 4 },
  ];

  return (
    <section
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
        gap: "16px",
        marginTop: "20px",
      }}
    >
      {items.map((item, index) => (
        <div
          key={index}
          style={{
            padding: "18px",
            border: "1.5px solid #cbd5e1",
            borderRadius: "12px",
            backgroundColor: "#ffffff",
          }}
        >
          <p style={{ margin: 0, fontSize: "14px", color: "#64748b" }}>
            {item.label}
          </p>
          <h2 style={{ margin: "8px 0 0", fontSize: "26px", color: "#237a4b" }}>
            {item.value}
          </h2>
        </div>
      ))}
    </section>
  );
}
