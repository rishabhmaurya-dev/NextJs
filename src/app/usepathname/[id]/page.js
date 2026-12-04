"use client";
import React from "react";
import { usePathname, useSearchParams, useParams } from "next/navigation";

const page = () => {
  const pathname = usePathname();
  const params = useParams();
  const search = useSearchParams();
  return (
    <div>
      <h1>{pathname}</h1>
      <h2>{params.id}</h2>
      <h2>{search.get("name")}</h2>
    </div>
  );
};

export default page;

//  Server Component (page.js) Mein Query Params Kaise Padhein?
// Agar aap page.js (Server Component) mein bina "use client" ke query params read karna chahte hain, toh Next.js khud searchParams prop pass karta hai (Next.js 15/16 mein yeh Promise hota hai):

// JavaScript
// // src/app/courses/page.js (Server Component)
// export default async function CoursesPage({ searchParams }) {
//   const resolvedParams = await searchParams;
//   const search = resolvedParams.search || "";
//   const status = resolvedParams.status || "all";

//   return (
//     <div>
//       <h1>Showing results for: {search || "All Courses"}</h1>
//       <p>Filter: {status}</p>
//     </div>
//   );
// }
