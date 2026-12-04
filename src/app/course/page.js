// src/app/courses/[slug]/page.js
import { notFound } from "next/navigation";

export default async function CourseDetailPage({ params }) {
  const { slug } = await params;

  // Maan lo database mein course nahi mila
  const course = null;

  if (!course) {
    notFound(); // Turant sabse nazdeeki not-found.js render karega!
  }

  return <h1>{course.title}</h1>;
}
