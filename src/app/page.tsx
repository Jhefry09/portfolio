import { ViewTransition } from "react";
import { PortfolioClient } from "@/components/portfolio/PortfolioClient";

export default function HomePage() {
  return (
    <ViewTransition
      enter={{
        "nav-forward": "nav-forward",
        "nav-back": "nav-back",
        default: "none",
      }}
      exit={{
        "nav-forward": "nav-forward",
        "nav-back": "nav-back",
        default: "none",
      }}
      default="none"
    >
      <PortfolioClient />
    </ViewTransition>
  );
}
