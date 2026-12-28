import type { Metadata } from "next";
import CoffeeTime from "@/components/CoffeeTime";
import "./coffee-time.css";

export const metadata: Metadata = {
  title: "Coffee Time — BREW TIME",
  description:
    "Find a mindful coffee schedule based on your waking and sleeping routine.",
};

export default function CoffeeTimePage() {
  return <CoffeeTime />;
}
