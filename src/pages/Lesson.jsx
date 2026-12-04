import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  List,
  Save,
} from 'lucide-react';
import { CURRICULUM_MODULES } from '../data/curriculum';
import { getAdjacentLessons, getLessonById, getLessonsForModule, getModuleForLesson } from '../data/lessons';
import { useLearning } from '../context/LearningContext';
import RCodeBlock from '../components/common/RCodeBlock';
import LessonVisual from '../components/lessons/LessonVisual';

const TOC_ITEMS = [
  { id: 'sec-objectives', label: 'Learning Objectives' },
  { id: 'sec-intro', label: 'Introduction' },
  { id: 'sec-simple', label: 'Simple Explanation' },
  { id: 'sec-detailed', label: 'Detailed Explanation' },
  { id: 'sec-why', label: 'Why It Matters' },
  { id: 'sec-how', label: 'How It Works' },
  { id: 'sec-terms', label: 'Important Terminology' },
  { id: 'sec-syntax', label: 'Syntax & Code Examples' },
  { id: 'sec-visual', label: 'Visual Explanation' },
  { id: 'sec-realworld', label: 'Real-World Application' },
  { id: 'sec-mistakes', label: 'Common Mistakes & Best Practices' },
  { id: 'sec-summary', label: 'Summary' },
  { id: 'sec-check', label: 'Knowledge Check' },
  { id: 'sec-exercises', label: 'Practical Exercises' },
];

export default function Lesson() {
  const { lessonId } = useParams();
  const lesson = getLessonById(lessonId);
  const currentModule = getModuleForLesson(lessonId);
  const { prev, next } = getAdjacentLessons(lessonId);

  const {
    state,
    markLessonVisited,
    toggleLessonComplete,
    toggleLessonBookmark,
    saveLessonNote,
  } = useLearning();

  const [expandedModules, setExpandedModules] = useState({});
  const [mobileCurriculumOpen, setMobileCurriculumOpen] = useState(false);
  const [noteDraft, setNoteDraft] = useState('');
  const [noteSavedMsg, setNoteSavedMsg] = useState(false);

  // Knowledge check state per question index
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [submittedChecks, setSubmittedChecks] = useState({});

  // Exercise toggles
  const [openHints, setOpenHints] = useState({});
  const [openSolutions, setOpenSolutions] = useState({});

  useEffect(() => {
    if (lesson) {
      markLessonVisited(lesson.id, lesson.title);
      setNoteDraft(state.notes[lesson.id] || '');
      setSelectedAnswers({});
      setSubmittedChecks({});
      setOpenHints({});
      setOpenSolutions({});
      if (currentModule) {
        setExpandedModules((prevMap) => ({ ...prevMap, [currentModule.id]: true }));
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [lessonId]);

  if (!lesson || !currentModule) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">Lesson Not Found</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Choose any lesson from the 15-module curriculum.
        </p>
        <Link
          to="/courses"
          className="mt-6 inline-flex items-center px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-semibold"
        >
          Browse Curriculum
        </Link>
      </div>
    );
  }

  const isCompleted = state.completedLessons.includes(lesson.id);
  const isBookmarked = state.bookmarkedLessons.includes(lesson.id);

  const handleSaveNote = () => {
    saveLessonNote(lesson.id, noteDraft);
    setNoteSavedMsg(true);
    setTimeout(() => setNoteSavedMsg(false), 1800);
  };

  const toggleModuleTree = (mId) => {
    setExpandedModules((prevMap) => ({ ...prevMap, [mId]: !prevMap[mId] }));
  };

  const renderModuleTree = () => (
    <div className="space-y-2">
      {CURRICULUM_MODULES.map((mod) => {
        const isOpen = !!expandedModules[mod.id];
        const modLessons = getLessonsForModule(mod.id);
        return (
          <div key={mod.id} className="border-b border-slate-100 dark:border-slate-800/70 pb-2">
            <button
              type="button"
              onClick={() => toggleModuleTree(mod.id)}
              className="w-full text-left flex items-start justify-between gap-2 py-1.5 px-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/60 cursor-pointer"
            >
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-200 leading-snug">
                {mod.number}. {mod.title}
              </span>
              {isOpen ? (
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
              ) : (
                <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
              )}
            </button>
            {isOpen && (
              <ul className="mt-1 space-y-1 pl-2">
                {modLessons.map((l) => {
                  const active = l.id === lesson.id;
                  const done = state.completedLessons.includes(l.id);
                  return (
                    <li key={l.id}>
                      <Link
                        to={`/lesson/${l.id}`}
                        onClick={() => setMobileCurriculumOpen(false)}
                        className={`flex items-start gap-2 px-2 py-1.5 rounded-md text-xs transition-colors ${
                          active
                            ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-semibold'
                            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        {done ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        ) : (
                          <Circle className="w-3.5 h-3.5 text-slate-300 dark:text-slate-600 shrink-0 mt-0.5" />
                        )}
                        <span className="leading-snug">{l.title}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Mobile Module Drawer Toggle */}
      <div className="xl:hidden mb-4 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setMobileCurriculumOpen(!mobileCurriculumOpen)}
          className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer"
        >
          <List className="w-4 h-4" />
          {mobileCurriculumOpen ? 'Hide Course Modules' : 'Browse All 15 Modules'}
        </button>
        <Link
          to={`/courses/${currentModule.id}`}
          className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline"
        >
          Module {currentModule.number} Overview
        </Link>
      </div>

      {mobileCurriculumOpen && (
        <div className="xl:hidden mb-6 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] max-h-96 overflow-y-auto">
          {renderModuleTree()}
        </div>
      )}

      {/* 3-Column Lesson Layout: Left Modules · Center Educational Content · Right TOC & Notes */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        {/* Left Sidebar: Course Modules & Lessons */}
        <aside className="hidden xl:block xl:col-span-3 sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto pr-2">
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322]">
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3 pb-2 border-b border-slate-100 dark:border-slate-800">
              Curriculum Modules
            </div>
            {renderModuleTree()}
          </div>
        </aside>

        {/* Center: Main Educational Content (Full 20-Part Structure) */}
        <article className="xl:col-span-6 space-y-8 min-w-0">
          {/* 1. Lesson Header */}
          <header className="p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322]">
            <div className="text-xs font-medium text-blue-600 dark:text-blue-400">
              Module {currentModule.number}: {currentModule.title} · {currentModule.level} · {lesson.duration}
            </div>
            <h1 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white leading-tight">
              {lesson.title}
            </h1>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => toggleLessonComplete(lesson.id, lesson.title)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  isCompleted
                    ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                    : 'bg-blue-600 hover:bg-blue-700 text-white'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                {isCompleted ? 'Completed' : 'Mark Lesson Complete'}
              </button>

              <button
                type="button"
                onClick={() => toggleLessonBookmark(lesson.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                  isBookmarked
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <Bookmark className="w-4 h-4" fill={isBookmarked ? 'currentColor' : 'none'} />
                {isBookmarked ? 'Bookmarked' : 'Bookmark Lesson'}
              </button>
            </div>
          </header>

          {/* 2. Learning Objectives */}
          <section id="sec-objectives" className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322]">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-3">
              Learning Objectives
            </h2>
            <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
              {lesson.objectives.map((obj, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="font-mono text-xs font-semibold text-blue-600 dark:text-blue-400 mt-0.5">
                    0{idx + 1}.
                  </span>
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 3. Introduction & 4. Simple Explanation */}
          <section id="sec-intro" className="space-y-6">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-2.5">
                Introduction
              </h2>
              <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                {lesson.introduction}
              </p>
            </div>

            <div
              id="sec-simple"
              className="p-6 rounded-xl border border-blue-200 dark:border-blue-900/60 bg-blue-50/60 dark:bg-blue-950/25"
            >
              <h2 className="font-display text-lg font-bold text-blue-900 dark:text-blue-300 mb-2">
                Simple Explanation (Plain English)
              </h2>
              <p className="text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed">
                {lesson.simpleExplanation}
              </p>
            </div>
          </section>

          {/* 5. Detailed Explanation, 6. Why It Matters, 7. How It Works */}
          <section id="sec-detailed" className="space-y-6 pt-2 border-t border-slate-200 dark:border-slate-800">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-2.5">
                Detailed Explanation
              </h2>
              <div className="text-base text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                {lesson.detailedExplanation}
              </div>
            </div>

            <div id="sec-why">
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-2">
                Why This Concept Matters
              </h2>
              <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                {lesson.whyItMatters}
              </p>
            </div>

            <div id="sec-how">
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-2">
                How It Works Under the Hood
              </h2>
              <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                {lesson.howItWorks}
              </p>
            </div>
          </section>

          {/* 8. Important Terminology */}
          <section id="sec-terms" className="pt-4 border-t border-slate-200 dark:border-slate-800">
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-4">
              Important Terminology
            </h2>
            <div className="divide-y divide-slate-200 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-[#0D1322]">
              {lesson.terminology.map((item) => (
                <div key={item.term} className="p-4">
                  <dt className="font-semibold text-sm text-slate-900 dark:text-white">{item.term}</dt>
                  <dd className="mt-1 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.definition}
                  </dd>
                </div>
              ))}
            </div>
          </section>

          {/* 9. Syntax, 10. Code Examples, 11. Line-by-Line, 12. Expected Output */}
          <section id="sec-syntax" className="space-y-6 pt-4 border-t border-slate-200 dark:border-slate-800">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-3">
                Syntax Blueprint
              </h2>
              <RCodeBlock code={lesson.syntax} title="Syntax Pattern" showLineNumbers={false} allowPlayground={false} />
            </div>

            {lesson.codeExamples.map((ex, exIdx) => (
              <div key={exIdx} className="space-y-4">
                <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                  Code Demonstration: {ex.title}
                </h3>
                <RCodeBlock code={ex.code} title={`${lesson.id}_example_${exIdx + 1}.R`} />

                {/* 11. Line-by-Line Explanation */}
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] overflow-hidden">
                  <div className="px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Line-by-Line Code Explanation
                  </div>
                  <div className="divide-y divide-slate-100 dark:divide-slate-800/70">
                    {ex.lineByLine.map((step, sIdx) => (
                      <div key={sIdx} className="p-3.5 space-y-1">
                        <code className="block text-xs font-mono text-blue-700 dark:text-blue-400">
                          {step.line}
                        </code>
                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          {step.explanation}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 12. Expected Output */}
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-900 text-slate-100 p-4 font-mono text-xs">
                  <div className="text-slate-400 mb-1.5">Expected Console Output:</div>
                  <pre className="whitespace-pre-wrap text-emerald-400 leading-5">{ex.expectedOutput}</pre>
                </div>
              </div>
            ))}
          </section>

          {/* 13. Visual Explanation */}
          {lesson.visual && (
            <section id="sec-visual" className="pt-4 border-t border-slate-200 dark:border-slate-800">
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-4">
                Visual Explanation
              </h2>
              <LessonVisual visual={lesson.visual} />
            </section>
          )}

          {/* 14. Real-World Application */}
          <section id="sec-realworld" className="pt-4 border-t border-slate-200 dark:border-slate-800">
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-2">
              Real-World Application
            </h2>
            <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {lesson.realWorldApplication}
            </p>
          </section>

          {/* 15. Common Mistakes & 16. Best Practices */}
          <section id="sec-mistakes" className="space-y-6 pt-4 border-t border-slate-200 dark:border-slate-800">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-3">
                Common Beginner Mistakes
              </h2>
              <div className="space-y-3">
                {lesson.commonMistakes.map((m, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl border border-amber-200 dark:border-amber-900/50 bg-amber-50/50 dark:bg-amber-950/20"
                  >
                    <div className="text-sm font-semibold text-amber-900 dark:text-amber-300">
                      Mistake: {m.mistake}
                    </div>
                    <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                      <span className="font-medium">Why it happens:</span> {m.why}
                    </p>
                    <p className="mt-1 text-sm text-emerald-800 dark:text-emerald-300">
                      <span className="font-medium">How to fix it:</span> {m.fix}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-3">
                Best Practices
              </h2>
              <ul className="space-y-2 text-sm sm:text-base text-slate-700 dark:text-slate-300">
                {lesson.bestPractices.map((bp, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold">✓</span>
                    <span>{bp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* 17. Summary */}
          <section id="sec-summary" className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322]">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-2">
              Lesson Summary
            </h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {lesson.summary}
            </p>
          </section>

          {/* 18. Knowledge-Check Questions */}
          <section id="sec-check" className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Knowledge Check
            </h2>
            {lesson.knowledgeCheck.map((q, qIdx) => {
              const picked = selectedAnswers[qIdx];
              const isSubmitted = !!submittedChecks[qIdx];
              const isCorrect = picked === q.correctIndex;

              return (
                <div
                  key={qIdx}
                  className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] space-y-3"
                >
                  <p className="text-sm sm:text-base font-medium text-slate-900 dark:text-white">
                    {qIdx + 1}. {q.question}
                  </p>
                  <div className="space-y-2">
                    {q.options.map((opt, oIdx) => (
                      <label
                        key={oIdx}
                        className={`flex items-start gap-3 p-3 rounded-lg border text-sm cursor-pointer transition-colors ${
                          picked === oIdx
                            ? 'border-blue-600 bg-blue-50/70 dark:bg-blue-950/40 text-slate-900 dark:text-white'
                            : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                        }`}
                      >
                        <input
                          type="radio"
                          name={`kc-${lesson.id}-${qIdx}`}
                          checked={picked === oIdx}
                          onChange={() => {
                            setSelectedAnswers((p) => ({ ...p, [qIdx]: oIdx }));
                            setSubmittedChecks((p) => ({ ...p, [qIdx]: false }));
                          }}
                          className="mt-1"
                        />
                        <span>{opt}</span>
                      </label>
                    ))}
                  </div>

                  <button
                    type="button"
                    disabled={picked === undefined}
                    onClick={() => setSubmittedChecks((p) => ({ ...p, [qIdx]: true }))}
                    className="px-4 py-2 rounded-lg bg-blue-600 disabled:bg-slate-300 dark:disabled:bg-slate-700 text-white text-xs font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed"
                  >
                    Check Answer
                  </button>

                  {isSubmitted && (
                    <div
                      className={`p-3.5 rounded-lg text-sm ${
                        isCorrect
                          ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-900'
                          : 'bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200 border border-rose-200 dark:border-rose-900'
                      }`}
                    >
                      <div className="font-semibold">
                        {isCorrect ? 'Correct!' : 'Not quite — review the explanation:'}
                      </div>
                      <p className="mt-1">{q.explanation}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </section>

          {/* 19. Practical Exercises */}
          <section id="sec-exercises" className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Practical Exercises
            </h2>
            {lesson.exercises.map((ex, idx) => (
              <div
                key={idx}
                className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] space-y-3"
              >
                <p className="text-sm sm:text-base text-slate-800 dark:text-slate-200 whitespace-pre-line">
                  {ex.prompt}
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => setOpenHints((p) => ({ ...p, [idx]: !p[idx] }))}
                    className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    {openHints[idx] ? 'Hide Hint' : 'Show Hint'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setOpenSolutions((p) => ({ ...p, [idx]: !p[idx] }))}
                    className="px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-blue-600 text-xs font-medium text-white hover:opacity-90 cursor-pointer"
                  >
                    {openSolutions[idx] ? 'Hide Sample Solution' : 'Reveal Sample Solution'}
                  </button>
                </div>

                {openHints[idx] && (
                  <p className="text-xs sm:text-sm text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/40 p-3 rounded-lg">
                    Hint: {ex.hint}
                  </p>
                )}
                {openSolutions[idx] && (
                  <pre className="p-3.5 rounded-lg bg-slate-900 text-emerald-400 font-mono text-xs overflow-x-auto whitespace-pre-wrap">
                    {ex.solution}
                  </pre>
                )}
              </div>
            ))}
          </section>

          {/* 20. Further Learning & Previous/Next Navigation */}
          <section className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322]">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-2">
              Further Learning
            </h2>
            <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
              {lesson.furtherLearning.map((item, i) => (
                <li key={i}>· {item}</li>
              ))}
            </ul>

            <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              {prev ? (
                <Link
                  to={`/lesson/${prev.id}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  <ArrowLeft className="w-4 h-4 shrink-0" />
                  <span className="truncate max-w-60">Previous: {prev.title}</span>
                </Link>
              ) : (
                <div />
              )}

              {next ? (
                <Link
                  to={`/lesson/${next.id}`}
                  className="inline-flex items-center justify-end gap-2 px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold"
                >
                  <span className="truncate max-w-60">Next: {next.title}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </Link>
              ) : (
                <Link
                  to="/practice"
                  className="inline-flex items-center justify-end gap-2 px-4 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold"
                >
                  <span>Take Final Assessment</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </Link>
              )}
            </div>
          </section>
        </article>

        {/* Right Sidebar: Table of Contents & Personal Notes */}
        <aside className="xl:col-span-3 space-y-6 xl:sticky xl:top-20">
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322]">
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3">
              On This Page
            </div>
            <ul className="space-y-1.5 text-xs">
              {TOC_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="block py-1 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                Personal Lesson Notes
              </span>
              {noteSavedMsg && (
                <span className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                  Saved
                </span>
              )}
            </div>
            <textarea
              rows={5}
              value={noteDraft}
              onChange={(e) => setNoteDraft(e.target.value)}
              placeholder="Write your own reminders or questions about this lesson..."
              className="w-full p-2.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-blue-500"
            />
            <button
              type="button"
              onClick={handleSaveNote}
              className="mt-2.5 w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-lg bg-slate-900 dark:bg-blue-600 hover:opacity-90 text-white text-xs font-semibold cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              Save Note
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
