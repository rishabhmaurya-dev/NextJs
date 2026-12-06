import ClientCourses from "./ClientCourses";
async function getCOurses() {
  await new Promise((r) => setTimeout(r, 1500));
  return ["MERN Stack", "Next.js 16", "abc"];
}

const page = async () => {
  const data = await getCOurses();
  const renderedAt = new Date().toISOString();
  return (
    <div>
      <h1>Server fetch</h1>
      <p>Rendered at: {renderedAt}</p>
      <ul>
        {data.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>

      <ClientCourses />
    </div>
  );
};

export default page;

// SSR steps (Next.js Server Component)
// Browser route maangta hai (GET /demo).

// Server par component function chalta hai; await par ruk kar data laata hai.

// Data milne ke baad return (...) se bhara hua HTML + RSC payload banta hai.

// Server response bhejta hai — is component ka apna JS bundle browser ko nahi jata.

// Browser HTML paint karta hai; content turant dikhta hai.

// Yahin khatam: na state, na useEffect, na re-render. Agli request par step 1 se dubara.
