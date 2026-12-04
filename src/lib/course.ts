import { noteChange, scopedKey } from "@/lib/account";

export type CourseId = "bbh" | "ruth";

export type Course = {
  id: CourseId;
  kind: "textbook" | "passage";
  label: string;
};

export const COURSES: Course[] = [
  { id: "bbh", kind: "textbook", label: "Basics of Biblical Hebrew" },
  { id: "ruth", kind: "passage", label: "Ruth" },
];

const KEY = "bbh-course-v1";

export function courseById(id: CourseId) {
  return COURSES.find((course) => course.id === id) ?? COURSES[0];
}

export function loadCourse(): CourseId {
  if (typeof localStorage === "undefined") return "bbh";
  const raw = localStorage.getItem(scopedKey(KEY));
  return raw === "ruth" ? "ruth" : "bbh";
}

export function saveCourse(id: CourseId) {
  if (typeof localStorage === "undefined") return;
  localStorage.setItem(scopedKey(KEY), id);
  noteChange();
}
