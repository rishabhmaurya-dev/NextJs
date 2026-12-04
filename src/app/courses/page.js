async function getCourses() {
  // Simulate slow API / MongoDB call
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        "React Fundamentals",
        "MongoDB Aggregation",
        "Next.js App Router",
      ]);
    }, 2000);
  });

  // 2nd way

  // await new Promise((resolve) => setTimeout(resolve, 2000));
  // return ["React Fundamentals", "MongoDB Aggregation", "Next.js App Router"];
}

export default async function CoursesPage() {
  const courses = await getCourses();

  return (
    <div style={{ padding: "24px" }}>
      <h1>All Courses</h1>
      <ul>
        {courses.map((course) => (
          <li key={course}>{course}</li>
        ))}
      </ul>
    </div>
  );
}
