"use client";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="mx-auto max-w-md p-8 text-center">
      <h1 className="mb-4 text-xl font-bold">משהו השתבש · Something went wrong</h1>
      <button className="btn" onClick={reset}>נסו שוב · Retry</button>
    </main>
  );
}
