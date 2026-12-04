import Link from "next/link";

export default function NotFound() {
  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1>404 — Page Not Found</h1>
      <p>Yeh page ya resource exist nahi karta.</p>
      <Link href="/login">Go back to Dashboard</Link>
    </div>
  );
}
