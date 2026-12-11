import { Suspense } from "react";
import type { Metadata } from "next";
import { WorkGrid, WorkSection } from "@/components/projects/WorkSection";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Case studies in operations systems and automation, AI video and animation, and product and web apps.",
};

export default function WorkPage() {
  return (
    <Suspense fallback={<WorkGrid active="all" />}>
      <WorkSection basePath="/work" />
    </Suspense>
  );
}
