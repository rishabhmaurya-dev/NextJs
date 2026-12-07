import { Suspense } from "react";
import LiveStats from "./LiveStats";

export default function PprDemoPage() {
  return (
    <main>
      <h1>LearnSpace</h1>
      <p>Ye part pehle se ready hai.</p>

      <Suspense fallback={<p>Stats aa rahe hain...</p>}>
        <LiveStats />
      </Suspense>
    </main>
  );
}
