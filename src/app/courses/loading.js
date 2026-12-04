export default function CoursesLoading() {
  return (
    <div style={{ padding: "24px" }}>
      <div
        style={{
          width: "220px",
          height: "28px",
          background: "#e2e8f0",
          borderRadius: "6px",
          marginBottom: "16px",
        }}
      />
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "16px",
        }}
      >
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            style={{
              height: "140px",
              background: "#f1f5f9",
              borderRadius: "10px",
              border: "1px solid #e2e8f0",
            }}
          />
        ))}
      </div>
    </div>
  );
}
