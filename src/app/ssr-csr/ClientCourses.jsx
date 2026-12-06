// src/app/demo/ClientCourses.js ('use client' — client fetch)
"use client";

import { useEffect, useState } from "react";

export default function ClientCourses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const id = setTimeout(() => {
      setCourses(["MERN Stack", "Next.js 16"]);
      setLoading(false);
    }, 1500);

    return () => clearTimeout(id);
  }, []);

  return (
    <section>
      <h2>Client fetch</h2>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <ul>
          {courses.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      )}
    </section>
  );
}

// CSR steps (pure SPA, jaise React)
// Browser route maangta hai (GET /courses).

// Server lagbhag khaali HTML bhejta hai (<div id="root"></div>) + JS bundle links.

// Browser JS download, parse, aur execute karta hai.

// React mount hota hai aur pehla render chalata hai — aksar loading = true (Loading...).

// Mount ke baad useEffect API call bhejta hai.

// Response aane par setState chalta hai; React dubara render karke DOM update karta hai.
