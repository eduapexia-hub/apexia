/* Static export: an on-demand lookup for existing lesson progress.
   This is not an exam syllabus, prerequisite graph or readiness assessment. */
import { subjectsFull } from "@/lib/lessons";

export const dynamic = "force-static";

export function GET() {
  const items = subjectsFull.flatMap((subject) => subject.chapters.flatMap((chapter) =>
    chapter.lessons.filter((lesson) => lesson.slug !== "coming-soon").map((lesson) => ({
      key: `${subject.slug}-${chapter.slug}-${lesson.slug}`,
      href: `/learn/${subject.slug}/${chapter.slug}/${lesson.slug}`,
      title: lesson.title,
      subject: subject.name,
    }))));
  return Response.json(items);
}
