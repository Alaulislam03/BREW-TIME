import type { Metadata } from "next";
import BrewingGuide from "@/components/BrewingGuide";
import "./brewing-guide.css";

export const metadata: Metadata = {
  title: "Brewing Guide — BREW TIME",
  description: "Explore coffee brewing methods, learn each brewing step, and calculate your coffee-to-water ratio.",
};

export default function BrewingGuidePage() {
  return <BrewingGuide />;
}