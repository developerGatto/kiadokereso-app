"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { questions } from "./questions";
import { decideResult } from "./decision";
import type { Answers } from "./decision";

export default function QuizPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Partial<Answers>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const submissionLock = useRef(false);

  const currentQuestion = questions[currentIndex];
  const router = useRouter();

  async function handleAnswer(value: string) {
    if (submissionLock.current) return;

    const updatedAnswers = {
      ...answers,
      [questions[currentIndex].id]: value,
    };

    setAnswers(updatedAnswers);

    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      return;
    }

    submissionLock.current = true;
    setIsSubmitting(true);
    setSubmitError("");

    const result = decideResult(updatedAnswers as Answers);
    const params = new URLSearchParams({ primary: result.primary });

    if ("secondary" in result && result.secondary) {
      params.set("secondary", result.secondary);
    }

    try {
      const response = await fetch("/api/log-result", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          answers: updatedAnswers,
          primary: result.primary,
          secondary: "secondary" in result ? result.secondary : null,
        }),
      });
      const data = await response.json();

      if (!response.ok || data?.success !== true) {
        throw new Error("Az eredmény mentése nem sikerült.");
      }

      router.push(`/result?${params.toString()}`);
    } catch {
      setSubmitError(
        "Nem sikerült elmenteni a válaszaidat. Ellenőrizd az internetkapcsolatot, majd próbáld újra.",
      );
      setIsSubmitting(false);
      submissionLock.current = false;
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="max-w-xl w-full px-6 space-y-10">
        <h1 className="text-2xl font-medium text-center">
          {currentQuestion.text}
        </h1>

        {isSubmitting && (
          <p role="status" className="text-center font-medium text-[#1f3d2b]">
            Rögzítjük a válaszaidat, készül az eredményed…
          </p>
        )}

        {submitError && (
          <p role="alert" className="text-center text-red-700">
            {submitError}
          </p>
        )}

        <div className="space-y-4">
          {currentQuestion.options.map((option) => (
            <button
              key={option.value}
              onClick={() => handleAnswer(option.value)}
              disabled={isSubmitting}
              className="
                w-full
                border border-gray-300
                px-6 py-4
                text-left
                hover:border-black
                transition
                disabled:cursor-not-allowed
                disabled:opacity-60
              "
            >
              {option.label}
            </button>
          ))}
        </div>

        <p className="text-sm text-gray-500 text-center">
          {currentIndex + 1} / {questions.length}
        </p>
      </div>
    </div>
  );
}
