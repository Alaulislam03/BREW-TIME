"use client";

import { useEffect, useState } from "react";

const quotes = [
  {
    text: "Life happens, coffee helps.",
    author: "DAILY COFFEE THOUGHT",
  },
  {
    text: "Great things begin with a little coffee.",
    author: "DAILY COFFEE THOUGHT",
  },
  {
    text: "Take your time. Enjoy every sip.",
    author: "DAILY COFFEE THOUGHT",
  },
  {
    text: "A cup of coffee can make an ordinary day special.",
    author: "DAILY COFFEE THOUGHT",
  },
  {
    text: "Believe in yourself, one cup at a time.",
    author: "DAILY COFFEE THOUGHT",
  },
  {
    text: "Slow mornings, warm coffee, peaceful minds.",
    author: "DAILY COFFEE THOUGHT",
  },
  {
    text: "Every day is a fresh opportunity to brew something great.",
    author: "DAILY COFFEE THOUGHT",
  },
];

export default function DailyQuote() {
  const [quoteIndex, setQuoteIndex] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const today = new Date();
      const startOfYear = new Date(today.getFullYear(), 0, 0);

      const dayOfYear = Math.floor(
        (today.getTime() - startOfYear.getTime()) / 86400000
      );

      setQuoteIndex(dayOfYear % quotes.length);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  const quote = quotes[quoteIndex];

  return (
    <div className="quote-inner container">
      <div>
        <span className="eyebrow">A MOMENT TO PAUSE</span>
        <h2>Today&apos;s coffee thought.</h2>
      </div>

      <blockquote>
        &ldquo;{quote.text}&rdquo;
        <cite>— {quote.author}</cite>
      </blockquote>

      <div className="quote-mark">&ldquo;</div>
    </div>
  );
}