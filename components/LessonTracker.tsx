"use client";
/* Step 585: marks a lesson "started" (opened) in the honest state engine.
   Opening is recorded as started only — never as completed or learned. */
import { useEffect } from "react";
import { recordOpen } from "@/lib/learnProgress";
export default function LessonTracker({ lessonKey }: { lessonKey: string }) {
  useEffect(() => { recordOpen(lessonKey); }, [lessonKey]);
  return null;
}
