import type { Metadata } from "next";
import { AdmissionPage } from "@/components/admission/AdmissionPage";

export const metadata: Metadata = {
  title: "Admission — Pollocks School | Visakhapatnam",
  description:
    "Pre-Nursery to Tenth Standard, CBSE. Tell us about your child and our team will take it from there.",
};

export default function Admission() {
  return <AdmissionPage />;
}
