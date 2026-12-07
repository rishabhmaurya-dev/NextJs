import { Suspense } from "react";

const courseList = async () => {
  const pr = await new Promise((r) => setTimeout(r, 10000));
  return ["m", "s"];
};

const CourseList = async () => {
  const courses = await courseList();
  return (
    <div>
      {courses.map((item) => {
        return <li key={item}>{item}</li>;
      })}
    </div>
  );
};

const page = () => {
  return (
    <div>
      <h1>Suspense</h1>
      <Suspense fallback={<h1>Loading...</h1>}>
        <CourseList />
      </Suspense>
    </div>
  );
};

export default page;
