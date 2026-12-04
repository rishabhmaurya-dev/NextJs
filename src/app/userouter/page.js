"use client";
import React from "react";
import { useRouter } from "next/navigation";

const page = () => {
  const router = useRouter();
  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <h1>useRouter</h1>
      <button onClick={() => router.push("/login")}>Go to Home</button>
    </div>
  );
};

export default page;

// 4. Server Component Mein Redirect Kaise Karein?
// Kyunki useRouter() Server Components mein nahi chalta, wahan redirect() function (next/navigation se) use hota hai:
// import { redirect } from "next/navigation";

// export default async function ProtectedPage() {
//   const isLoggedIn = false;

//   if (!isLoggedIn) {
//     redirect("/login");
//   }

//   return <h1>Secret Dashboard</h1>;
// }


// router.push("/courses")-- Naye route par jaata hai aur browser history mein entry      add karta hai(Back button se wapas aa sakte hain).

//   router.replace("/dashboard")	Current URL ko replace karta hai bina history mein add kiye(Login / Logout ke baad best, taaki Back dabane par wapas login screen na khule).

//   router.back()	Browser ke Back button jaisa—ek step pichhle page par le jaata hai.

//   router.forward()	Browser ke Forward button jaisa—ek step aage ke page par le jaata hai.

//   router.refresh()	Current route ko server se dobara fetch karke fresh data dikhata  hai, bina React state ya scroll position khoye (e.g. naya course add karne ke baad list update karna).