import { createFileRoute } from "@tanstack/react-router";
import { AppGate } from "@/components/app-gate";
import { StudyApp } from "@/components/study-app";

export const Route = createFileRoute("/")({
  component: () => (
    <AppGate>
      <StudyApp />
    </AppGate>
  ),
});
