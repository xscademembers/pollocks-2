import type { Metadata } from "next";
import { HomePage } from "@/components/home/HomePage";

export const metadata: Metadata = {
  title: "Pollocks School — Best CBSE School in Visakhapatnam | Est. 1966",
  description:
    "Established in 1966, we provide quality education from Pre-Nursery to the Tenth Standard through the C.B.S.E stream — catering to the needs of each child.",
};

export default function Home() {
  return <HomePage />;
}
