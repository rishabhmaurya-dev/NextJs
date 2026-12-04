// src/app/global-error.js
"use client";

export default function GlobalError({ error, reset }) {
  return (
    <html>
      <body style={{ padding: "40px", fontFamily: "sans-serif" }}>
        <h2>Critical Application Error</h2>
        <p>{error.message}</p>
        <button onClick={() => reset()}>Reload Application</button>
      </body>
    </html>
  );
}
