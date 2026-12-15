import type { Metadata } from "next";
import { AboutPage } from "@/components/about/AboutPage";

export const metadata: Metadata = {
  title: "About — Pollocks School | Visakhapatnam",
  description:
    "We foster an environment where children are not just taught but inspired to learn on their own terms — to think independently and solve problems creatively.",
};

export default function About() {
  return <AboutPage />;
}
