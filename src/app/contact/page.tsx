import type { Metadata } from "next";
import { ContactPage } from "@/components/contact/ContactPage";

export const metadata: Metadata = {
  title: "Contact — Pollocks School | Visakhapatnam",
  description:
    "Our team is ready to answer your questions. Fill out the form and we'll come back to you in a jiffy.",
};

export default function Contact() {
  return <ContactPage />;
}
