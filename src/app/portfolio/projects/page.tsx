import type { Metadata } from "next";
import { WorkSection } from "@/components/projects/WorkSection";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Case studies in operations systems and automation, AI video and animation, and product and web apps.",
};

export default function PortfolioProjectsPage() {
  return <WorkSection />;
}
