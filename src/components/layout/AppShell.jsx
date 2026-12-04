import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  BookMarked,
  BookOpen,
  Code2,
  Compass,
  FolderKanban,
  Home,
  Info,
  LayoutDashboard,
  Library,
  Menu,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { useLearning } from '../../context/LearningContext';
import { searchPlatform } from '../../utils/searchUtils';

const SIDEBAR_GROUPS = [
  {
    label: 'Learn',
    items: [
      { to: '/', label: 'Home', icon: Home, end: true },
      { to: '/dashboard', label: 'Learning Dashboard', icon: LayoutDashboard },
      { to: '/roadmap', label: 'Learning Roadmap', icon: Compass },
      { to: '/courses', label: 'Courses', icon: BookOpen },
    ],
  },
  {
    label: 'Apply',
    items: [
      { to: '/practice', label: 'Practice', icon: Code2 },
      { to: '/projects', label: 'Projects', icon: FolderKanban },
    ],
  },
  {
    label: 'Reference',
    items: [
      { to: '/glossary', label: 'R Glossary', icon: BookMarked },
      { to: '/resources', label: 'Resources', icon: Library },
      { to: '/about', label: 'About', icon: Info },
    ],
  },
];

export default function AppShell({ children }) {
  const { theme, toggleTheme, sidebarCollapsed, setSidebarCollapsed, stats } = useLearning();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const searchInputRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  const searchResults = useMemo(() => searchPlatform(query), [query]);

  const handleSelectResult = (to) => {
    setSearchOpen(false);
    setQuery('');
    navigate(to);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-[#080C16] dark:text-slate-100">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 h-14 border-b border-slate-200 dark:border-slate-800/90 bg-white/95 dark:bg-[#0B101D]/95 backdrop-blur-sm">
        <div className="h-full px-4 lg:px-6 flex items-center justify-between gap-8">
          {/* Zone 1: Sidebar toggle + Single-line Brand Wordmark */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              className="hidden lg:inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
            >
              {sidebarCollapsed ? <PanelLeftOpen className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
            </button>
            <Link
              to="/"
              className="font-display text-base sm:text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0"
            >
              R-STUDIO LEARNER
            </Link>
          </div>

          {/* Zone 2: Concise single-line primary navigation links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
            <NavLink
              to="/courses"
              className={({ isActive }) =>
                `whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                  isActive
                    ? 'border-blue-600 text-blue-600 dark:text-blue-400 dark:border-blue-400'
                    : 'border-transparent hover:text-slate-900 dark:hover:text-white'
                }`
              }
            >
              Courses
            </NavLink>
            <NavLink
              to="/roadmap"
              className={({ isActive }) =>
                `whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                  isActive
                    ? 'border-blue-600 text-blue-600 dark:text-blue-400 dark:border-blue-400'
                    : 'border-transparent hover:text-slate-900 dark:hover:text-white'
                }`
              }
            >
              Roadmap
            </NavLink>
            <NavLink
              to="/practice"
              className={({ isActive }) =>
                `whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                  isActive
                    ? 'border-blue-600 text-blue-600 dark:text-blue-400 dark:border-blue-400'
                    : 'border-transparent hover:text-slate-900 dark:hover:text-white'
                }`
              }
            >
              Practice
            </NavLink>
            <NavLink
              to="/projects"
              className={({ isActive }) =>
                `whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                  isActive
                    ? 'border-blue-600 text-blue-600 dark:text-blue-400 dark:border-blue-400'
                    : 'border-transparent hover:text-slate-900 dark:hover:text-white'
                }`
              }
            >
              Projects
            </NavLink>
            <NavLink
              to="/glossary"
              className={({ isActive }) =>
                `whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                  isActive
                    ? 'border-blue-600 text-blue-600 dark:text-blue-400 dark:border-blue-400'
                    : 'border-transparent hover:text-slate-900 dark:hover:text-white'
                }`
              }
            >
              Glossary
            </NavLink>
          </nav>

          {/* Zone 3: Search trigger, theme switch, and primary CTA */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search curriculum, functions, and glossary"
              className="inline-flex items-center gap-2 h-9 px-3 rounded-lg border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-900 text-xs text-slate-600 dark:text-slate-300 hover:border-blue-500/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden xl:inline text-[11px] font-mono text-slate-400">Ctrl+K</kbd>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <Link
              to={`/lesson/${stats.nextLessonId}`}
              className="inline-flex items-center justify-center h-9 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              {stats.completedCount > 0 ? 'Continue Learning' : 'Start Learning'}
            </Link>
          </div>
        </div>
      </header>

      {/* Main Layout with Collapsible Sidebar */}
      <div className="flex-1 flex">
        {/* Desktop Collapsible Sidebar */}
        <aside
          className={`hidden lg:flex flex-col shrink-0 border-r border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#0B101D] transition-[width] duration-200 ${
            sidebarCollapsed ? 'w-16' : 'w-60'
          }`}
        >
          <div className="sticky top-14 h-[calc(100vh-3.5rem)] flex flex-col justify-between py-4 px-2.5 overflow-y-auto">
            <div className="space-y-5">
              {SIDEBAR_GROUPS.map((group) => (
                <div key={group.label}>
                  {!sidebarCollapsed && (
                    <div className="px-3 mb-1.5 text-[11px] font-semibold tracking-wider text-slate-400 dark:text-slate-500">
                      {group.label}
                    </div>
                  )}
                  <ul className="space-y-1">
                    {group.items.map((item) => {
                      const Icon = item.icon;
                      return (
                        <li key={item.to}>
                          <NavLink
                            to={item.to}
                            end={item.end}
                            title={sidebarCollapsed ? item.label : undefined}
                            className={({ isActive }) =>
                              `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                                isActive
                                  ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300'
                                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white'
                              }`
                            }
                          >
                            <Icon className="w-4 h-4 shrink-0" />
                            {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
                          </NavLink>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>

            {!sidebarCollapsed && (
              <div className="mt-6 mx-1 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60">
                <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300 mb-1.5">
                  <span className="font-medium">Course Progress</span>
                  <span className="font-mono tabular-nums font-semibold">{stats.overallPercentage}%</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-blue-600 dark:bg-blue-500 rounded-full transition-all duration-300"
                    style={{ width: `${stats.overallPercentage}%` }}
                  />
                </div>
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  {stats.completedCount} of {stats.totalLessons} lessons done
                </p>
              </div>
            )}
          </div>
        </aside>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div
              className="fixed inset-0 bg-black/50 backdrop-blur-xs"
              onClick={() => setMobileMenuOpen(false)}
            />
            <nav className="relative z-10 w-72 max-w-[85vw] bg-white dark:bg-[#0B101D] border-r border-slate-200 dark:border-slate-800 h-full overflow-y-auto p-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-200 dark:border-slate-800">
                  <span className="font-display font-bold text-base text-slate-900 dark:text-white">
                    R-STUDIO LEARNER
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label="Close navigation menu"
                    className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-5">
                  {SIDEBAR_GROUPS.map((group) => (
                    <div key={group.label}>
                      <div className="px-3 mb-1.5 text-xs font-semibold text-slate-400 dark:text-slate-500">
                        {group.label}
                      </div>
                      <ul className="space-y-1">
                        {group.items.map((item) => {
                          const Icon = item.icon;
                          return (
                            <li key={item.to}>
                              <NavLink
                                to={item.to}
                                end={item.end}
                                className={({ isActive }) =>
                                  `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium ${
                                    isActive
                                      ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300'
                                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60'
                                  }`
                                }
                              >
                                <Icon className="w-4 h-4 shrink-0" />
                                <span>{item.label}</span>
                              </NavLink>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 mt-6 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                {stats.completedCount} / {stats.totalLessons} lessons completed ({stats.overallPercentage}%)
              </div>
            </nav>
          </div>
        )}

        {/* Main Content + Footer */}
        <div className="flex-1 min-w-0 flex flex-col">
          <main className="flex-1 min-w-0">{children}</main>

          <footer className="border-t border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0B101D] mt-16">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="md:col-span-2">
                  <div className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    R-STUDIO LEARNER
                  </div>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 max-w-md leading-relaxed">
                    Learn R. Master Data. Build Your Future. A complete 15-module interactive platform guiding absolute beginners to professional statistical modeling, reporting, and Shiny development.
                  </p>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">Platform</h3>
                  <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                    <li><Link to="/courses" className="hover:text-blue-600 dark:hover:text-blue-400">All 15 Modules</Link></li>
                    <li><Link to="/roadmap" className="hover:text-blue-600 dark:hover:text-blue-400">Learning Roadmap</Link></li>
                    <li><Link to="/practice" className="hover:text-blue-600 dark:hover:text-blue-400">Playground & Quizzes</Link></li>
                    <li><Link to="/projects" className="hover:text-blue-600 dark:hover:text-blue-400">10 Guided Projects</Link></li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">Reference</h3>
                  <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                    <li><Link to="/glossary" className="hover:text-blue-600 dark:hover:text-blue-400">R Glossary & Functions</Link></li>
                    <li><Link to="/resources" className="hover:text-blue-600 dark:hover:text-blue-400">Official Docs & Datasets</Link></li>
                    <li><Link to="/dashboard" className="hover:text-blue-600 dark:hover:text-blue-400">Student Dashboard</Link></li>
                    <li><Link to="/about" className="hover:text-blue-600 dark:hover:text-blue-400">About & Architecture</Link></li>
                  </ul>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
                <span>R-STUDIO LEARNER · Educational Open Learning Platform</span>
                <span>Progress saved automatically in your browser · No account required</span>
              </div>
            </div>
          </footer>
        </div>
      </div>

      {/* Global Search Modal */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={() => setSearchOpen(false)}
          />
          <div className="relative z-10 w-full max-w-2xl rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0F1624] shadow-2xl overflow-hidden">
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200 dark:border-slate-800">
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                ref={searchInputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search lessons, R functions (mean, filter, lm), packages, or terms..."
                className="flex-1 bg-transparent text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="text-xs px-2 py-1 rounded border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              >
                Esc
              </button>
            </div>

            <div className="max-h-96 overflow-y-auto p-2">
              {!query.trim() ? (
                <div className="p-6 text-center text-sm text-slate-500 dark:text-slate-400">
                  Try searching for <span className="font-mono text-blue-600 dark:text-blue-400">vector</span>,{' '}
                  <span className="font-mono text-blue-600 dark:text-blue-400">ggplot2</span>,{' '}
                  <span className="font-mono text-blue-600 dark:text-blue-400">dplyr</span>,{' '}
                  <span className="font-mono text-blue-600 dark:text-blue-400">p-value</span>, or{' '}
                  <span className="font-mono text-blue-600 dark:text-blue-400">Shiny</span>.
                </div>
              ) : searchResults.length === 0 ? (
                <div className="p-6 text-center text-sm text-slate-500 dark:text-slate-400">
                  No matches found for "{query}". Try another R keyword or concept.
                </div>
              ) : (
                <ul className="divide-y divide-slate-100 dark:divide-slate-800/70">
                  {searchResults.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => handleSelectResult(item.to)}
                        className="w-full text-left px-3.5 py-3 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-colors flex items-start justify-between gap-4 cursor-pointer"
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-medium text-slate-900 dark:text-white truncate">
                            {item.title}
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                            {item.subtitle}
                          </div>
                        </div>
                        <span className="text-xs font-medium text-blue-600 dark:text-blue-400 shrink-0">
                          {item.type}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
