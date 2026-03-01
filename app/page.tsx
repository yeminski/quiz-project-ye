"use client";

import { useState } from "react";

type PersonalityKey = "health-nut" | "sweet-enthusiast" | "zen-minimalist" | "night-owl";
type Screen = "start" | "quiz" | "result";

const LABELS = ["A", "B", "C", "D"];

const questions = [
  {
    question: "It's Friday night. What are you most likely doing?",
    answers: [
      { text: "Hitting the gym or a fitness class", personality: "health-nut" as PersonalityKey },
      { text: "Trying that new dessert place everyone's been talking about", personality: "sweet-enthusiast" as PersonalityKey },
      { text: "Home by 9, tea in hand, early bedtime", personality: "zen-minimalist" as PersonalityKey },
      { text: "Out until 2am — you'll figure out tomorrow, tomorrow", personality: "night-owl" as PersonalityKey },
    ],
  },
  {
    question: "What does your ideal Sunday morning look like?",
    answers: [
      { text: "Up early, workout done by 7am", personality: "health-nut" as PersonalityKey },
      { text: "Slow start, pastry, and something good on TV", personality: "sweet-enthusiast" as PersonalityKey },
      { text: "Quiet, no plans, just existing peacefully", personality: "zen-minimalist" as PersonalityKey },
      { text: "Recovering from last night with zero regrets", personality: "night-owl" as PersonalityKey },
    ],
  },
  {
    question: "How do you take your vacation?",
    answers: [
      { text: "Active trip — hiking, cycling, lots of steps", personality: "health-nut" as PersonalityKey },
      { text: "Food tour — the whole trip planned around restaurants", personality: "sweet-enthusiast" as PersonalityKey },
      { text: "Somewhere remote and quiet, fully offline", personality: "zen-minimalist" as PersonalityKey },
      { text: "Spontaneous, booked last minute, figure it out when you land", personality: "night-owl" as PersonalityKey },
    ],
  },
  {
    question: "What's your relationship with your phone?",
    answers: [
      { text: "Fitness apps, step counter, sleep tracker", personality: "health-nut" as PersonalityKey },
      { text: "Food delivery, dessert spots saved, restaurant wishlists", personality: "sweet-enthusiast" as PersonalityKey },
      { text: "Do Not Disturb on, notifications off, one app at a time", personality: "zen-minimalist" as PersonalityKey },
      { text: "Fully alive from 10pm–2am, dead before noon", personality: "night-owl" as PersonalityKey },
    ],
  },
  {
    question: "Pick a work style that sounds most like you:",
    answers: [
      { text: "Calendar blocked, standing desk, water bottle always full", personality: "health-nut" as PersonalityKey },
      { text: "Snacks nearby, reward yourself after every task", personality: "sweet-enthusiast" as PersonalityKey },
      { text: "Deep focus, minimal meetings, long uninterrupted stretches", personality: "zen-minimalist" as PersonalityKey },
      { text: "Deadline pressure is your love language, best work after dark", personality: "night-owl" as PersonalityKey },
    ],
  },
  {
    question: "What do people say about you most?",
    answers: [
      { text: "\"How do you have so much energy?\"", personality: "health-nut" as PersonalityKey },
      { text: "\"You always know the best places to eat\"", personality: "sweet-enthusiast" as PersonalityKey },
      { text: "\"You're so calm, nothing rattles you\"", personality: "zen-minimalist" as PersonalityKey },
      { text: "\"How are you functioning right now?\"", personality: "night-owl" as PersonalityKey },
    ],
  },
];

const personalities: Record<PersonalityKey, { name: string; emoji: string; coffee: string; tagline: string; description: string }> = {
  "health-nut": {
    name: "Health Nut",
    emoji: "🌿",
    coffee: "Oat Milk Americano",
    tagline: "Wellness in every sip",
    description: "You approach coffee the same way you approach life — with intention. Clean flavors, quality ingredients, and the energy to crush your next workout. The Oat Milk Americano is your perfect match: bold, smooth, and made to keep up with you.",
  },
  "sweet-enthusiast": {
    name: "Sweet Enthusiast",
    emoji: "🍮",
    coffee: "Caramel Latte",
    tagline: "Life's too short for bitter",
    description: "For you, coffee is a treat, not just a habit. You know how to find joy in the small things — a great pastry, a perfect dessert, a coffee that tastes like a hug. The Caramel Latte is everything you're about: rich, indulgent, and worth every sip.",
  },
  "zen-minimalist": {
    name: "Zen Minimalist",
    emoji: "🍵",
    coffee: "Black Coffee, Single Origin",
    tagline: "Simple. Clean. Perfect.",
    description: "You cut through the noise. You don't need bells and whistles — you need something real. Single origin black coffee is the purest expression of the bean, and that's exactly what you're after. No distractions, just excellence.",
  },
  "night-owl": {
    name: "Night Owl",
    emoji: "🌙",
    coffee: "Red Eye (coffee + espresso shot)",
    tagline: "Sleep is optional",
    description: "You do your best work when the world quiets down. Deadlines fuel you, late nights inspire you, and your coffee needs to keep pace. The Red Eye — a full coffee with an extra espresso shot — is built for people who refuse to slow down.",
  },
};

export default function Home() {
  const [screen, setScreen] = useState<Screen>("start");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<PersonalityKey[]>([]);
  const [result, setResult] = useState<PersonalityKey | null>(null);

  function handleAnswer(personality: PersonalityKey) {
    const newAnswers = [...answers, personality];
    if (currentQuestion === questions.length - 1) {
      const counts: Record<PersonalityKey, number> = {
        "health-nut": 0, "sweet-enthusiast": 0, "zen-minimalist": 0, "night-owl": 0,
      };
      newAnswers.forEach((p) => counts[p]++);
      const winner = (Object.keys(counts) as PersonalityKey[]).reduce((a, b) =>
        counts[a] >= counts[b] ? a : b
      );
      setAnswers(newAnswers);
      setResult(winner);
      setScreen("result");
    } else {
      setAnswers(newAnswers);
      setCurrentQuestion(currentQuestion + 1);
    }
  }

  function handleReset() {
    setScreen("start");
    setCurrentQuestion(0);
    setAnswers([]);
    setResult(null);
  }

  // ── Start screen ──────────────────────────────────────────────────────────
  if (screen === "start") {
    return (
      <div className="min-h-screen flex items-center justify-center p-6" style={{ backgroundColor: "#f5ede0" }}>
        <div
          className="border rounded-3xl shadow-xl p-10 max-w-md w-full text-center"
          style={{ backgroundColor: "#fffaf4", borderColor: "#ecddc8" }}
        >
          <p className="text-xs font-semibold uppercase tracking-widest mb-8" style={{ color: "#a0784a" }}>
            Basecamp Coffee
          </p>

          <div className="text-6xl mb-6">☕</div>

          <h1 className="text-3xl font-bold mb-3 leading-tight" style={{ color: "#3b2a1a", fontFamily: "'Lora', serif" }}>
            What&apos;s Your Coffee Personality?
          </h1>

          <p className="text-base mb-8 leading-relaxed" style={{ color: "#7a5c3e" }}>
            6 quick questions. One perfect drink. Let&apos;s find your signature coffee.
          </p>

          <button
            onClick={() => setScreen("quiz")}
            className="w-full py-4 rounded-2xl font-semibold text-base transition-all duration-200 hover:opacity-90 active:scale-95 cursor-pointer"
            style={{ backgroundColor: "#a0784a", color: "#fffaf4" }}
          >
            Find My Coffee →
          </button>

          <p className="text-xs mt-4" style={{ color: "#b89a7a" }}>Takes about 1 minute</p>
        </div>
      </div>
    );
  }

  // ── Result screen ─────────────────────────────────────────────────────────
  if (screen === "result" && result) {
    const p = personalities[result];
    return (
      <div className="min-h-screen flex items-center justify-center p-6" style={{ backgroundColor: "#f5ede0" }}>
        <div
          className="border rounded-3xl shadow-xl p-10 max-w-md w-full text-center"
          style={{ backgroundColor: "#fffaf4", borderColor: "#ecddc8" }}
        >
          <p className="text-xs font-semibold uppercase tracking-widest mb-6" style={{ color: "#a0784a" }}>
            Basecamp Coffee
          </p>

          <div className="text-5xl mb-4">{p.emoji}</div>

          <div
            className="inline-block px-4 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-4"
            style={{ backgroundColor: "#f0e4d0", color: "#a0784a" }}
          >
            Your personality
          </div>

          <h1 className="text-3xl font-bold mb-2" style={{ color: "#3b2a1a", fontFamily: "'Lora', serif" }}>
            {p.name}
          </h1>

          <p className="text-base italic mb-6" style={{ color: "#a0784a", fontFamily: "'Lora', serif" }}>
            &ldquo;{p.tagline}&rdquo;
          </p>

          <div
            className="rounded-2xl p-5 mb-6 border"
            style={{ backgroundColor: "#f5ede0", borderColor: "#ecddc8" }}
          >
            <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: "#a0784a" }}>
              Your signature drink
            </p>
            <p className="text-xl font-bold" style={{ color: "#3b2a1a", fontFamily: "'Lora', serif" }}>
              {p.coffee}
            </p>
          </div>

          <p className="text-sm leading-relaxed mb-8" style={{ color: "#5c4030" }}>
            {p.description}
          </p>

          <button
            onClick={handleReset}
            className="w-full py-3 rounded-2xl font-medium text-sm border transition-all duration-200 hover:opacity-80 cursor-pointer"
            style={{ borderColor: "#c9a87a", color: "#a0784a", backgroundColor: "transparent" }}
          >
            Take it again
          </button>
        </div>
      </div>
    );
  }

  // ── Quiz screen ───────────────────────────────────────────────────────────
  const q = questions[currentQuestion];
  const progressPct = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={{ backgroundColor: "#f5ede0" }}>
      <div
        className="border rounded-3xl shadow-xl p-8 max-w-md w-full"
        style={{ backgroundColor: "#fffaf4", borderColor: "#ecddc8" }}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#a0784a" }}>
            Basecamp Coffee
          </p>
          <p className="text-xs font-medium" style={{ color: "#b89a7a" }}>
            {currentQuestion + 1} / {questions.length}
          </p>
        </div>

        {/* Progress bar */}
        <div className="h-1.5 rounded-full mb-8" style={{ backgroundColor: "#ecddc8" }}>
          <div
            className="h-1.5 rounded-full transition-all duration-500"
            style={{ backgroundColor: "#a0784a", width: `${progressPct}%` }}
          />
        </div>

        {/* Question */}
        <h2
          className="text-xl font-bold mb-6 leading-snug"
          style={{ color: "#3b2a1a", fontFamily: "'Lora', serif" }}
        >
          {q.question}
        </h2>

        {/* Answer options */}
        <div className="flex flex-col gap-2.5">
          {q.answers.map((answer, i) => (
            <button
              key={i}
              onClick={() => handleAnswer(answer.personality)}
              className="flex items-center gap-4 text-left px-4 py-3.5 rounded-xl border transition-all duration-150 cursor-pointer group"
              style={{ backgroundColor: "#fffaf4", borderColor: "#ecddc8", color: "#3b2a1a" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#f5ede0";
                e.currentTarget.style.borderColor = "#a0784a";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#fffaf4";
                e.currentTarget.style.borderColor = "#ecddc8";
              }}
            >
              <span
                className="shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold transition-all duration-150"
                style={{ backgroundColor: "#f0e4d0", color: "#a0784a" }}
              >
                {LABELS[i]}
              </span>
              <span className="text-sm leading-snug" style={{ fontFamily: "'Inter', sans-serif" }}>
                {answer.text}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
