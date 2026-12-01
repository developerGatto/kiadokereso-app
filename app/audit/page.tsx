"use client";

import { useRef, useState } from "react";

export default function AuditPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const submissionLock = useRef(false);

  async function submitForm(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (submissionLock.current || isSubmitted) return;

    submissionLock.current = true;
    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const response = await fetch("/api/audit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, message }),
      });

      const data = await response.json();

      if (!response.ok || data?.success !== true) {
        throw new Error("Audit beküldése sikertelen.");
      }

      setIsSubmitted(true);
    } catch {
      setErrorMessage(
        "Nem sikerült elküldeni a jelentkezést. Kérjük, próbáld újra később.",
      );
      submissionLock.current = false;
    } finally {
      setIsSubmitting(false);
    }
  }

  const fieldClassName =
    "mt-1 w-full rounded-md border border-gray-400 bg-white px-3 py-2 text-[#111] shadow-sm outline-none transition focus:border-[#1f3d2b] focus:ring-2 focus:ring-[#1f3d2b]/20 disabled:bg-gray-100";

  return (
    <main className="mx-auto min-h-screen max-w-[680px] px-6 py-10 text-[#111]">
      <h1 className="text-3xl font-semibold">Szakmai audit</h1>

      <p className="mt-4 leading-relaxed text-gray-700">
        Ha szeretnéd, hogy szakértői szemmel átnézzük a könyvedet, hagyd itt az
        elérhetőséged és pár mondatban írd le a helyzeted.
      </p>

      <form onSubmit={submitForm} className="mt-6 space-y-5">
        <div>
          <label htmlFor="audit-email" className="block font-medium text-gray-800">
            Email cím
          </label>
          <input
            id="audit-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className={fieldClassName}
            autoComplete="email"
            required
            disabled={isSubmitting || isSubmitted}
          />
        </div>

        <div>
          <label htmlFor="audit-message" className="block font-medium text-gray-800">
            Rövid leírás
          </label>
          <textarea
            id="audit-message"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            rows={4}
            className={fieldClassName}
            required
            disabled={isSubmitting || isSubmitted}
          />
        </div>

        {errorMessage && (
          <p role="alert" className="rounded-md border border-red-300 bg-red-50 px-4 py-3 text-red-800">
            {errorMessage}
          </p>
        )}

        {isSubmitted && (
          <p role="status" className="rounded-md border border-green-300 bg-green-50 px-4 py-3 font-medium text-green-900">
            Köszönjük, a jelentkezésedet sikeresen elküldtük. Hamarosan felvesszük
            veled a kapcsolatot.
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting || isSubmitted}
          className="rounded-md bg-[#1f3d2b] px-5 py-3 font-medium text-white transition hover:bg-[#173021] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f3d2b] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting
            ? "Küldés…"
            : isSubmitted
              ? "Jelentkezés elküldve"
              : "Jelentkezem szakmai auditra"}
        </button>
      </form>
    </main>
  );
}
