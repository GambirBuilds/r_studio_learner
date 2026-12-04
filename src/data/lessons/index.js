import { CURRICULUM_MODULES } from '../curriculum';
import { PART1_LESSONS } from './part1_foundations';
import { PART2_LESSONS } from './part2_core_r';
import { PART3_LESSONS } from './part3_data_wrangling';
import { PART4_LESSONS } from './part4_statistics';
import { PART5_LESSONS } from './part5_professional';

export const ALL_LESSONS = [
  ...PART1_LESSONS,
  ...PART2_LESSONS,
  ...PART3_LESSONS,
  ...PART4_LESSONS,
  ...PART5_LESSONS,
];

const LESSON_MAP = new Map(ALL_LESSONS.map((lesson) => [lesson.id, lesson]));

export function getLessonById(lessonId) {
  return LESSON_MAP.get(lessonId) || null;
}

export function getLessonsForModule(moduleId) {
  return ALL_LESSONS.filter((lesson) => lesson.moduleId === moduleId).sort((a, b) => a.order - b.order);
}

export function getModuleForLesson(lessonId) {
  const lesson = getLessonById(lessonId);
  if (!lesson) return null;
  return CURRICULUM_MODULES.find((mod) => mod.id === lesson.moduleId) || null;
}

export function getAdjacentLessons(lessonId) {
  const idx = ALL_LESSONS.findIndex((lesson) => lesson.id === lessonId);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? ALL_LESSONS[idx - 1] : null,
    next: idx < ALL_LESSONS.length - 1 ? ALL_LESSONS[idx + 1] : null,
  };
}
