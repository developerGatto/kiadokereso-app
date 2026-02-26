import { Suspense } from "react";
import ResultClient from "./ResultClient";

export default function Page() {
  return (
    <Suspense fallback={<div>Betöltés...</div>}>
      <ResultClient />
    </Suspense>
  );
}