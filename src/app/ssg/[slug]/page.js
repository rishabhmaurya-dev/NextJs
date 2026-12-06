import Link from "next/link";
import { notFound } from "next/navigation";

const TOPIC_DETAILS = {
  indexes: {
    title: "MongoDB Indexes",
    note: "Query filter aur sort ke hisaab se compound index order set hota hai.",
  },
  "app-router": {
    title: "Next.js App Router",
    note: "Server Component default hai; state ya effects ke liye use client lagta hai.",
  },
  "jwt-rotation": {
    title: "Refresh Token Rotation",
    note: "Har refresh par naya token issue hota hai; purana token dubara aaye to family revoke hoti hai.",
  },
};

export const dynamicParams = false;

export async function generateStaticParams() {
  return Object.keys(TOPIC_DETAILS).map((slug) => ({ slug }));
}

export default async function SsgTopicPage({ params }) {
  const { slug } = await params;
  const topic = TOPIC_DETAILS[slug];

  if (!topic) notFound();

  const builtAt = new Date().toISOString();

  return (
    <main>
      <h1>{topic.title}</h1>
      <p>{topic.note}</p>
      <p>Detail build timestamp: {builtAt}</p>
      <Link href="/ssg-demo">Wapas jao</Link>
    </main>
  );
}
