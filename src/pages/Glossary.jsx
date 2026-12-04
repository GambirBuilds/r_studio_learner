import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Bookmark, Search } from 'lucide-react';
import { GLOSSARY_TERMS, R_FUNCTION_REFERENCE } from '../data/glossary';
import { useLearning } from '../context/LearningContext';
import RCodeBlock from '../components/common/RCodeBlock';

export default function Glossary() {
  const [searchParams] = useSearchParams();
  const { state, toggleTermBookmark } = useLearning();

  const [tab, setTab] = useState(searchParams.get('tab') === 'functions' ? 'functions' : 'terms');
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState('All');

  useEffect(() => {
    const t = searchParams.get('tab');
    const q = searchParams.get('q');
    if (t === 'functions' || t === 'terms') setTab(t);
    if (q !== null) setQuery(q);
  }, [searchParams]);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(GLOSSARY_TERMS.map((t) => t.category)))],
    []
  );

  const filteredTerms = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_TERMS.filter((item) => {
      const catMatch = category === 'All' || item.category === category;
      const textMatch =
        !q ||
        item.term.toLowerCase().includes(q) ||
        item.simpleDefinition.toLowerCase().includes(q) ||
        item.detailedExplanation.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [query, category]);

  const filteredFunctions = useMemo(() => {
    const q = query.trim().toLowerCase();
    return R_FUNCTION_REFERENCE.filter(
      (fn) =>
        !q ||
        fn.name.toLowerCase().includes(q) ||
        fn.package.toLowerCase().includes(q) ||
        fn.purpose.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            R Glossary & Function Reference
          </h1>
          <p className="mt-2 text-slate-600 dark:text-slate-300">
            Search plain-language definitions, statistical terms, common R error messages, and core function syntax.
          </p>
        </div>

        <div className="inline-flex p-1 rounded-xl bg-slate-200/70 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shrink-0">
          <button
            type="button"
            onClick={() => setTab('terms')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              tab === 'terms'
                ? 'bg-white dark:bg-blue-600 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Terminology ({GLOSSARY_TERMS.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('functions')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              tab === 'functions'
                ? 'bg-white dark:bg-blue-600 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            R Function Reference ({R_FUNCTION_REFERENCE.length})
          </button>
        </div>
      </div>

      {/* Search & Category Filter */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={tab === 'terms' ? 'Search glossary terms or errors...' : 'Search function name or package (dplyr, stats)...'}
            className="w-full pl-9 pr-3 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-blue-500"
          />
        </div>

        {tab === 'terms' && (
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  category === cat
                    ? 'bg-blue-600 text-white'
                    : 'bg-white dark:bg-[#0D1322] border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-blue-400'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* TAB 1: TERMS */}
      {tab === 'terms' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredTerms.length === 0 ? (
            <div className="md:col-span-2 p-8 text-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] text-sm text-slate-500 dark:text-slate-400">
              No glossary entries matched "{query}".
            </div>
          ) : (
            filteredTerms.map((item) => {
              const saved = state.bookmarkedTerms.includes(item.id);
              return (
                <article
                  key={item.id}
                  className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-xs font-medium text-blue-600 dark:text-blue-400">
                        {item.category}
                      </div>
                      <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white mt-0.5">
                        {item.term}
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleTermBookmark(item.id)}
                      aria-label={saved ? `Unbookmark ${item.term}` : `Bookmark ${item.term}`}
                      className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                        saved
                          ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400'
                          : 'border-slate-200 dark:border-slate-700 text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      <Bookmark className="w-4 h-4" fill={saved ? 'currentColor' : 'none'} />
                    </button>
                  </div>

                  <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                    {item.simpleDefinition}
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.detailedExplanation}
                  </p>

                  <RCodeBlock code={item.example} title="Example" showLineNumbers={false} />

                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    Related: {item.related.join(' · ')}
                  </div>
                </article>
              );
            })
          )}
        </div>
      )}

      {/* TAB 2: FUNCTION REFERENCE */}
      {tab === 'functions' && (
        <div className="space-y-4">
          {filteredFunctions.length === 0 ? (
            <div className="p-8 text-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] text-sm text-slate-500 dark:text-slate-400">
              No R functions matched "{query}".
            </div>
          ) : (
            filteredFunctions.map((fn) => (
              <div
                key={fn.id}
                className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] grid grid-cols-1 lg:grid-cols-12 gap-5 items-start"
              >
                <div className="lg:col-span-5 space-y-2">
                  <div className="text-xs text-indigo-600 dark:text-indigo-400 font-medium">
                    Package: {fn.package}
                  </div>
                  <h2 className="font-mono text-lg font-bold text-slate-900 dark:text-white">
                    {fn.name}
                  </h2>
                  <p className="text-sm text-slate-700 dark:text-slate-300">{fn.purpose}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Tip: {fn.notes}</p>
                </div>

                <div className="lg:col-span-7 space-y-3">
                  <div className="text-xs font-mono p-3 rounded-lg bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 overflow-x-auto">
                    Syntax: {fn.syntax}
                  </div>
                  <RCodeBlock code={fn.example} title={`${fn.name} Example`} showLineNumbers={false} />
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
