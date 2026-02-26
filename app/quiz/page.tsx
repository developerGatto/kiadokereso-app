"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { questions } from "./questions";
import { decideResult } from "./decision";
import type { Answers } from "./decision";

export default function QuizPage() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [answers, setAnswers] = useState<Partial<Answers>>({});

    const currentQuestion = questions[currentIndex];
    const router = useRouter();

    async function handleAnswer(value: string) {
        const updatedAnswers = {
        ...answers,
        [questions[currentIndex].id]: value,
        };

        setAnswers(updatedAnswers);

        if (currentIndex < questions.length - 1) {
        setCurrentIndex(currentIndex + 1);
        } else {
            const result = decideResult(updatedAnswers as Answers);

            await fetch("/api/log-result", {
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

            const params = new URLSearchParams({
            primary: result.primary,
            });

            if ("secondary" in result && result.secondary) {
                params.set("secondary", result.secondary);
            }

            router.push(`/result?${params.toString()}`);
        // ide jön majd a result logika / redirect
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center">
        <div className="max-w-xl w-full px-6 space-y-10">
            {/* Kérdés */}
            <h1 className="text-2xl font-medium text-center">
            {currentQuestion.text}
            </h1>

            {/* Opciók */}
            <div className="space-y-4">
            {currentQuestion.options.map((option) => (
                <button
                key={option.value}
                onClick={() => handleAnswer(option.value)}
                className="
                    w-full
                    border border-gray-300
                    px-6 py-4
                    text-left
                    hover:border-black
                    transition
                "
                >
                {option.label}
                </button>
            ))}
            </div>

            {/* Progress (diszkrét) */}
            <p className="text-sm text-gray-500 text-center">
            {currentIndex + 1} / {questions.length}
            </p>
        </div>
        </div>
    );
}