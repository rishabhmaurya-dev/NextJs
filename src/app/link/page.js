import React from "react";
import { Link } from "next/link";

const page = () => {
  return (
    <div>
      <Link href={`/courses`}>Open MongoDB Course</Link>
      <Link
        href={{
          pathname: "/courses",
          query: { category: "react", page: "2" },
        }}
      >
        React Courses (Page 2)
      </Link>
    </div>
  );
};

export default page;
