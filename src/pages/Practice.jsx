import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  BookmarkPlus,
  Check,
  Copy,
  Eraser,
  Play,
  RotateCcw,
  Server,
  Trash2,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { PLAYGROUND_CHALLENGES, QUIZ_SUITES } from '../data/quizzes';
import { BACKEND_CONFIG, PLAYGROUND_EXAMPLES, rExecutionService } from '../services/rExecutionService';
import RCodeBlock from '../components/common/RCodeBlock';

function evaluateQuestion(q, answer) {
  if (q.type === 'fill_blank') {
    const clean = (answer || '').trim().toLowerCase();
    return q.acceptedAnswers.some((acc) => acc.toLowerCase() === clean);
  }
  if (q.type === 'write_code') {
    const code = (answer || '').replace(/\s+/g, ' ').trim();
    if (!code) return false;
    return q.requiredPatterns.every((pattern) => new RegExp(pattern, 'i').test(code));
  }
  return answer === q.correctAnswer;
}

export default function Practice() {
  const location = useLocation();
  const { state, saveSnippet, deleteSnippet, recordQuizResult } = useLearning();

  const [activeTab, setActiveTab] = useState(
    location.state?.tab === 'assessments' ? 'assessments' : 'playground'
  );

  // Playground state
  const [selectedExampleId, setSelectedExampleId] = useState(PLAYGROUND_EXAMPLES[0].id);
  const [code, setCode] = useState(location.state?.starterCode || PLAYGROUND_EXAMPLES[0].code);
  const [runResult, setRunResult] = useState(null);
  const [running, setRunning] = useState(false);
  const [copied, setCopied] = useState(false);
  const [snippetTitle, setSnippetTitle] = useState('');
  const [snippetSaved, setSnippetSaved] = useState(false);
  const [showArchGuide, setShowArchGuide] = useState(false);
  const [openChallengeSol, setOpenChallengeSol] = useState({});

  // Assessment state
  const [selectedQuizId, setSelectedQuizId] = useState(QUIZ_SUITES[0].id);
  const [answers, setAnswers] = useState({});
  const [submittedQuiz, setSubmittedQuiz] = useState(false);

  useEffect(() => {
    if (location.state?.starterCode) {
      setCode(location.state.starterCode);
      setActiveTab('playground');
      setRunResult(null);
    }
  }, [location.state]);

  const currentExample =
    PLAYGROUND_EXAMPLES.find((ex) => ex.id === selectedExampleId) || PLAYGROUND_EXAMPLES[0];
  const currentQuiz = QUIZ_SUITES.find((q) => q.id === selectedQuizId) || QUIZ_SUITES[0];

  const handleSelectExample = (ex) => {
    setSelectedExampleId(ex.id);
    setCode(ex.code);
    setRunResult(null);
  };

  const handleRun = async () => {
    setRunning(true);
    const res = await rExecutionService.execute(code);
    setRunResult(res);
    setRunning(false);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleSaveSnippet = (e) => {
    e.preventDefault();
    if (!code.trim()) return;
    saveSnippet(snippetTitle || 'Saved R Script', code);
    setSnippetTitle('');
    setSnippetSaved(true);
    setTimeout(() => setSnippetSaved(false), 1800);
  };

  const handleQuizSelect = (qId) => {
    setSelectedQuizId(qId);
    setAnswers({});
    setSubmittedQuiz(false);
  };

  const handleSubmitQuiz = (e) => {
    e.preventDefault();
    let score = 0;
    for (const q of currentQuiz.questions) {
      if (evaluateQuestion(q, answers[q.id])) score += 1;
    }
    setSubmittedQuiz(true);
    recordQuizResult(currentQuiz.id, currentQuiz.title, score, currentQuiz.questions.length);
  };

  const handleRetryQuiz = () => {
    setAnswers({});
    setSubmittedQuiz(false);
  };

  const quizScore = submittedQuiz
    ? currentQuiz.questions.reduce((acc, q) => acc + (evaluateQuestion(q, answers[q.id]) ? 1 : 0), 0)
    : 0;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            Practice Lab & Assessments
          </h1>
          <p className="mt-2 text-slate-600 dark:text-slate-300">
            Experiment with R syntax in the simulated playground and validate mastery across topic and final assessments.
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="inline-flex p-1 rounded-xl bg-slate-200/70 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('playground')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'playground'
                ? 'bg-white dark:bg-blue-600 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            R Code Playground
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('assessments')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'assessments'
                ? 'bg-white dark:bg-blue-600 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Quizzes & Assessments
          </button>
        </div>
      </div>

      {/* TAB 1: R PLAYGROUND */}
      {activeTab === 'playground' && (
        <div className="space-y-8">
          {/* Transparent Execution Mode Notice */}
          <div className="p-4 rounded-xl border border-blue-200 dark:border-blue-900/60 bg-blue-50/70 dark:bg-blue-950/25 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="text-xs sm:text-sm text-slate-700 dark:text-slate-200">
              <span className="font-semibold text-blue-800 dark:text-blue-300">
                Execution Mode:{' '}
                {BACKEND_CONFIG.endpoint
                  ? 'Connected Backend R API'
                  : 'Educational R Learning Simulator (Curated Examples & Core Expressions)'}
              </span>
              <span className="block text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                JavaScript does not natively run R binaries; this simulator evaluates core R math/vectors honestly and connects seamlessly to a backend R service when configured.
              </span>
            </div>
            <button
              type="button"
              onClick={() => setShowArchGuide(!showArchGuide)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-blue-300 dark:border-blue-800 text-xs font-semibold text-blue-700 dark:text-blue-300 hover:bg-blue-100/60 dark:hover:bg-blue-900/40 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Server className="w-3.5 h-3.5" />
              {showArchGuide ? 'Hide Backend Setup' : 'Connect Real R Backend'}
            </button>
          </div>

          {showArchGuide && (
            <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] space-y-3 text-sm text-slate-600 dark:text-slate-300">
              <h2 className="font-display font-bold text-slate-900 dark:text-white">
                Backend R Execution Service Integration Guide
              </h2>
              <p>
                To execute full arbitrary CRAN packages (`ggplot2`, `dplyr`, `lm`, `shiny`) from this playground:
              </p>
              <ol className="list-decimal pl-5 space-y-1.5 text-xs sm:text-sm">
                <li>Run an isolated Docker container with R + <code className="font-mono">plumber</code> exposing <code className="font-mono">POST /api/r/execute</code> with CPU/memory/timeout limits and disabled filesystem/network writes.</li>
                <li>Set <code className="font-mono">VITE_R_EXECUTION_API=https://your-r-runner.example.com/execute</code> in your environment variables.</li>
                <li><code className="font-mono">rExecutionService.execute(code)</code> automatically routes submissions to your live R backend and returns stdout/stderr.</li>
              </ol>
            </div>
          )}

          {/* Example Selector + Editor + Console */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Sidebar: Examples + Saved Snippets */}
            <div className="lg:col-span-4 space-y-5">
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322]">
                <h2 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3">
                  Curated R Example Programs
                </h2>
                <div className="space-y-2">
                  {PLAYGROUND_EXAMPLES.map((ex) => (
                    <button
                      key={ex.id}
                      type="button"
                      onClick={() => handleSelectExample(ex)}
                      className={`w-full text-left p-3 rounded-lg border transition-colors cursor-pointer ${
                        selectedExampleId === ex.id
                          ? 'border-blue-600 bg-blue-50/70 dark:bg-blue-950/40'
                          : 'border-slate-200 dark:border-slate-800 hover:border-blue-400'
                      }`}
                    >
                      <div className="text-xs font-semibold text-slate-900 dark:text-white">{ex.title}</div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {ex.level} · {ex.description}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Saved Snippets */}
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322]">
                <h2 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3">
                  Saved Snippets ({state.savedSnippets.length})
                </h2>
                {state.savedSnippets.length === 0 ? (
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Save any script from the editor to revisit it later.
                  </p>
                ) : (
                  <ul className="space-y-2">
                    {state.savedSnippets.map((snip) => (
                      <li
                        key={snip.id}
                        className="flex items-center justify-between gap-2 p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setCode(snip.code);
                            setRunResult(null);
                          }}
                          className="text-left text-xs font-medium text-slate-800 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 truncate cursor-pointer"
                        >
                          {snip.title}
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteSnippet(snip.id)}
                          aria-label={`Delete ${snip.title}`}
                          className="text-slate-400 hover:text-rose-500 shrink-0 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {/* Right: Code Editor + Output Console */}
            <div className="lg:col-span-8 space-y-4">
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] overflow-hidden">
                <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 bg-slate-50 dark:bg-slate-900/70">
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                    R Script Editor
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleRun}
                      disabled={running}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5" />
                      {running ? 'Running...' : 'Run Code'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setCode(currentExample.code);
                        setRunResult(null);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Reset Example
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setCode('');
                        setRunResult(null);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                    >
                      <Eraser className="w-3.5 h-3.5" />
                      Clear
                    </button>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                      {copied ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                </div>

                <textarea
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  rows={11}
                  spellCheck={false}
                  aria-label="R code editor"
                  className="w-full p-4 font-mono text-[13px] leading-6 bg-slate-50 dark:bg-[#0A0F1C] text-slate-900 dark:text-slate-100 focus:outline-none resize-y"
                />

                <form
                  onSubmit={handleSaveSnippet}
                  className="px-4 py-3 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 bg-slate-50/70 dark:bg-slate-900/50"
                >
                  <input
                    type="text"
                    value={snippetTitle}
                    onChange={(e) => setSnippetTitle(e.target.value)}
                    placeholder="Snippet title (e.g., Weekly Vector Stats)..."
                    className="flex-1 px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-blue-500"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-900 dark:bg-indigo-600 text-white text-xs font-semibold hover:opacity-90 cursor-pointer"
                  >
                    <BookmarkPlus className="w-3.5 h-3.5" />
                    {snippetSaved ? 'Snippet Saved!' : 'Save Snippet'}
                  </button>
                </form>
              </div>

              {/* Console Output Panel */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-950 text-slate-100 p-4 font-mono text-xs min-h-36">
                <div className="flex items-center justify-between text-slate-400 mb-2 pb-2 border-b border-slate-800">
                  <span>
                    Console Output (
                    {runResult?.mode === 'backend'
                      ? 'Live R Backend'
                      : runResult?.mode === 'curated-preview'
                      ? 'Verified Example Output'
                      : 'Simulated R Learning Preview'}
                    )
                  </span>
                </div>
                {!runResult ? (
                  <p className="text-slate-500">Click "Run Code" to evaluate your script.</p>
                ) : (
                  <div className="space-y-2">
                    {runResult.output && (
                      <pre className="whitespace-pre-wrap text-emerald-400 leading-5">
                        {runResult.output}
                      </pre>
                    )}
                    {runResult.error && (
                      <pre className="whitespace-pre-wrap text-rose-400 leading-5">
                        {runResult.error}
                      </pre>
                    )}
                  </div>
                )}
              </div>

              {/* Live Highlighted Reference View */}
              <RCodeBlock code={code} title="Syntax-Highlighted Script Preview" allowPlayground={false} />
            </div>
          </div>

          {/* Hands-on Practice Challenges */}
          <div className="pt-6 border-t border-slate-200 dark:border-slate-800">
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-4">
              Guided Coding Challenges
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {PLAYGROUND_CHALLENGES.map((ch) => (
                <div
                  key={ch.id}
                  className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="text-xs text-blue-600 dark:text-blue-400 font-medium">{ch.level}</div>
                    <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white mt-1">
                      {ch.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {ch.prompt}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setCode(ch.starterCode);
                          setRunResult(null);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 cursor-pointer"
                      >
                        Load Starter Code
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setOpenChallengeSol((p) => ({ ...p, [ch.id]: !p[ch.id] }))
                        }
                        className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer"
                      >
                        {openChallengeSol[ch.id] ? 'Hide Solution' : 'Solution'}
                      </button>
                    </div>
                    {openChallengeSol[ch.id] && (
                      <pre className="p-3 rounded-lg bg-slate-900 text-emerald-400 font-mono text-[11px] overflow-x-auto whitespace-pre-wrap">
                        {ch.solution}
                      </pre>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PRACTICE & ASSESSMENT SYSTEM */}
      {activeTab === 'assessments' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Quiz Selector Sidebar */}
          <div className="lg:col-span-4 space-y-3">
            {QUIZ_SUITES.map((suite) => {
              const prevRecord = state.quizScores[suite.id];
              const active = suite.id === selectedQuizId;
              return (
                <button
                  key={suite.id}
                  type="button"
                  onClick={() => handleQuizSelect(suite.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                    active
                      ? 'border-blue-600 bg-blue-50/70 dark:bg-blue-950/40'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] hover:border-blue-400'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>
                      {suite.category} · {suite.level}
                    </span>
                    {prevRecord && (
                      <span className="font-mono font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums">
                        Best: {prevRecord.percentage}%
                      </span>
                    )}
                  </div>
                  <div className="font-display text-sm font-semibold text-slate-900 dark:text-white mt-1">
                    {suite.title}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    {suite.questions.length} questions
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Assessment Form */}
          <form onSubmit={handleSubmitQuiz} className="lg:col-span-8 space-y-6">
            <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322]">
              <div className="text-xs font-medium text-blue-600 dark:text-blue-400">
                {currentQuiz.category} · {currentQuiz.level}
              </div>
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white mt-1">
                {currentQuiz.title}
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{currentQuiz.description}</p>
            </div>

            {submittedQuiz && (
              <div className="p-6 rounded-xl border border-blue-200 dark:border-blue-900 bg-blue-50/70 dark:bg-blue-950/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="font-display text-xl font-bold text-slate-900 dark:text-white tabular-nums">
                    Score: {quizScore} / {currentQuiz.questions.length} (
                    {Math.round((quizScore / currentQuiz.questions.length) * 100)}%)
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                    {quizScore === currentQuiz.questions.length
                      ? 'Outstanding work! Every single response was accurate.'
                      : 'Review the detailed explanations below and retry anytime to boost your score.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleRetryQuiz}
                  className="px-4 py-2 rounded-lg bg-slate-900 dark:bg-blue-600 text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Retry Assessment
                </button>
              </div>
            )}

            {currentQuiz.questions.map((q, idx) => {
              const userVal = answers[q.id];
              const isCorrect = submittedQuiz ? evaluateQuestion(q, userVal) : false;

              return (
                <div
                  key={q.id}
                  className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] space-y-4"
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>Question {idx + 1}</span>
                    <span className="capitalize">{q.type.replace('_', ' ')}</span>
                  </div>

                  <p className="text-base font-medium text-slate-900 dark:text-white">{q.prompt}</p>

                  {q.code && (
                    <RCodeBlock code={q.code} title="Code Snippet" showLineNumbers={false} allowPlayground={false} />
                  )}

                  {(q.type === 'mcq' || q.type === 'true_false' || q.type === 'predict_output' || q.type === 'find_error') && (
                    <div className="space-y-2">
                      {q.options.map((opt, oIdx) => (
                        <label
                          key={oIdx}
                          className={`flex items-start gap-3 p-3 rounded-lg border text-sm cursor-pointer transition-colors ${
                            userVal === oIdx
                              ? 'border-blue-600 bg-blue-50/70 dark:bg-blue-950/40 text-slate-900 dark:text-white'
                              : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          <input
                            type="radio"
                            name={q.id}
                            disabled={submittedQuiz}
                            checked={userVal === oIdx}
                            onChange={() => setAnswers((p) => ({ ...p, [q.id]: oIdx }))}
                            className="mt-1"
                          />
                          <span>{opt}</span>
                        </label>
                      ))}
                    </div>
                  )}

                  {q.type === 'fill_blank' && (
                    <input
                      type="text"
                      disabled={submittedQuiz}
                      value={userVal || ''}
                      onChange={(e) => setAnswers((p) => ({ ...p, [q.id]: e.target.value }))}
                      placeholder={q.placeholder}
                      className="w-full px-3.5 py-2.5 text-sm font-mono rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
                    />
                  )}

                  {q.type === 'write_code' && (
                    <textarea
                      rows={4}
                      disabled={submittedQuiz}
                      value={userVal || ''}
                      onChange={(e) => setAnswers((p) => ({ ...p, [q.id]: e.target.value }))}
                      placeholder={q.placeholder}
                      className="w-full p-3.5 text-sm font-mono rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
                    />
                  )}

                  {submittedQuiz && (
                    <div
                      className={`p-4 rounded-lg text-sm border ${
                        isCorrect
                          ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-900 text-emerald-900 dark:text-emerald-200'
                          : 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-900 text-rose-900 dark:text-rose-200'
                      }`}
                    >
                      <div className="font-semibold">{isCorrect ? 'Correct' : 'Incorrect'}</div>
                      <p className="mt-1">{q.explanation}</p>
                      {q.sampleSolution && (
                        <pre className="mt-2 p-2.5 rounded bg-slate-900 text-emerald-400 font-mono text-xs whitespace-pre-wrap">
                          {q.sampleSolution}
                        </pre>
                      )}
                    </div>
                  )}
                </div>
              );
            })}

            {!submittedQuiz && (
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Submit Assessment & Grade Answers
                </button>
              </div>
            )}
          </form>
        </div>
      )}
    </div>
  );
}
