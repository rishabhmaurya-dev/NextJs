// src/app/ssg/page.js
import Link from "next/link";

export const revalidate = 10; // production ke liye 60 ya 300 rakho

const GUIDES = [
  { slug: "mongodb", title: "MongoDB Indexing Basics" },
  { slug: "nextjs", title: "Next.js App Router Mental Model" },
];

export default function SsgPage() {
  const generatedAt = new Date().toISOString();

  return (
    <main>
      <h1>ISR Demo</h1>
      <p>Generated time: {generatedAt}</p>

      <ul>
        {GUIDES.map((guide) => (
          <li key={guide.slug}>
            <Link href={`/ssg/${guide.slug}`}>{guide.title}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
