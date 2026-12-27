import type { Metadata } from "next";
import NotFoundExperience from "../components/not-found-experience";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page missed its stop. Find your way back to Codreal.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <main className="flex flex-1 bg-background text-[#141311]">
      <NotFoundExperience />
    </main>
  );
}
