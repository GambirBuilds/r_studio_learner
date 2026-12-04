import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Bookmark, CheckCircle2, Circle } from 'lucide-react';
import { CURRICULUM_MODULES } from '../data/curriculum';
import { getLessonsForModule } from '../data/lessons';
import { useLearning } from '../context/LearningContext';

export default function CourseDetails() {
  const { moduleId } = useParams();
  const { state, toggleLessonBookmark } = useLearning();

  const moduleObj = CURRICULUM_MODULES.find((m) => m.id === moduleId);
  const lessons = getLessonsForModule(moduleId);

  if (!moduleObj) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
          Module Not Found
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          The requested curriculum module does not exist.
        </p>
        <Link
          to="/courses"
          className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-semibold"
        >
          Back to Courses
        </Link>
      </div>
    );
  }

  const completedCount = lessons.filter((l) => state.completedLessons.includes(l.id)).length;
  const pct = lessons.length > 0 ? Math.round((completedCount / lessons.length) * 100) : 0;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Link
        to="/courses"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to All 15 Modules
      </Link>

      <div className="p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322]">
        <div className="text-xs font-medium text-blue-600 dark:text-blue-400 mb-2">
          Module {moduleObj.number} · {moduleObj.level} · {moduleObj.estimatedTime}
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          {moduleObj.title}
        </h1>
        <p className="mt-3 text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
          {moduleObj.description}
        </p>

        <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="text-sm text-slate-600 dark:text-slate-300 tabular-nums">
            Progress: <span className="font-semibold text-slate-900 dark:text-white">{completedCount} of {lessons.length}</span> lessons completed ({pct}%)
          </div>
          {lessons[0] && (
            <Link
              to={`/lesson/${lessons[0].id}`}
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              {completedCount > 0 ? 'Continue Module' : 'Start Module'}
            </Link>
          )}
        </div>
      </div>

      {/* Lessons List */}
      <div className="mt-8 space-y-4">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          Module Lessons
        </h2>
        {lessons.map((lesson, idx) => {
          const isDone = state.completedLessons.includes(lesson.id);
          const isSaved = state.bookmarkedLessons.includes(lesson.id);

          return (
            <div
              key={lesson.id}
              className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-3.5 min-w-0">
                <div className="mt-0.5 shrink-0">
                  {isDone ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Circle className="w-5 h-5 text-slate-300 dark:text-slate-600" />
                  )}
                </div>
                <div className="min-w-0">
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    Lesson 0{idx + 1} · {lesson.duration} · {lesson.objectives.length} objectives
                  </div>
                  <Link
                    to={`/lesson/${lesson.id}`}
                    className="font-display text-base sm:text-lg font-semibold text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors block mt-0.5"
                  >
                    {lesson.title}
                  </Link>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 line-clamp-2">
                    {lesson.simpleExplanation}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => toggleLessonBookmark(lesson.id)}
                  aria-label={isSaved ? 'Remove lesson bookmark' : 'Bookmark lesson'}
                  className={`inline-flex items-center justify-center w-9 h-9 rounded-lg border transition-colors cursor-pointer ${
                    isSaved
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400'
                      : 'border-slate-200 dark:border-slate-700 text-slate-500 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
                </button>
                <Link
                  to={`/lesson/${lesson.id}`}
                  className="px-4 py-2 rounded-lg bg-slate-900 dark:bg-blue-600 hover:bg-slate-800 dark:hover:bg-blue-700 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  {isDone ? 'Review Lesson' : 'Open Lesson'}
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
