import Link from "next/link";

const TOPICS = [
  { slug: "indexes", title: "MongoDB Indexes" },
  { slug: "app-router", title: "Next.js App Router" },
  { slug: "jwt-rotation", title: "Refresh Token Rotation" },
];

export default function SsgDemoPage() {
  const builtAt = new Date().toISOString();

  return (
    <main>
      <h1>SSG Demo</h1>
      <p>Build timestamp: {builtAt}</p>

      <ul>
        {TOPICS.map((topic) => (
          <li key={topic.slug}>
            <Link href={`/ssg-demo/${topic.slug}`}>{topic.title}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
