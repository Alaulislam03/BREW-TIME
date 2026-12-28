"use client";

import dynamic from "next/dynamic";
import "./coffee-origins.css";

const CoffeeOriginsExplorer = dynamic(
  () => import("@/components/CoffeeOriginsExplorer"),
  {
    ssr: false,
    loading: () => <div className="origins-loading">Preparing the coffee atlas...</div>,
  }
);

export default function CoffeeOriginsPage() {
  return <CoffeeOriginsExplorer />;
}

