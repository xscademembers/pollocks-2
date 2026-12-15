import type { Metadata } from "next";
import { LeadershipPage } from "@/components/leadership/LeadershipPage";

export const metadata: Metadata = {
  title: "Leadership — Pollocks School | Visakhapatnam",
  description:
    "We challenge our students to celebrate the rich tradition of Pollocks, set by our Founder, and to seek an educated future armed with the values set by her.",
};

export default function Leadership() {
  return <LeadershipPage />;
}
