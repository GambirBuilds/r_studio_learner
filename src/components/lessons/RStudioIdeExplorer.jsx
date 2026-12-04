import { useState } from 'react';
import { BarChart3, Code2, Database, FolderOpen, Terminal } from 'lucide-react';
import { CartesianGrid, ResponsiveContainer, Scatter, ScatterChart, Tooltip, XAxis, YAxis } from 'recharts';

const SAMPLE_POINTS = [
  { wt: 1.9, mpg: 27.3 },
  { wt: 2.3, mpg: 22.8 },
  { wt: 2.6, mpg: 21.0 },
  { wt: 3.2, mpg: 19.7 },
  { wt: 3.5, mpg: 16.4 },
  { wt: 4.1, mpg: 14.3 },
  { wt: 5.2, mpg: 10.4 },
];

const PANE_DETAILS = {
  source: {
    title: '1. Source Editor (Top-Left)',
    role: 'Permanent script & document workspace (.R, .Rmd, .qmd)',
    explanation:
      'Write clean multi-line scripts here and save them permanently. Press Ctrl+Enter (Windows/Linux) or Cmd+Return (macOS) to send any line down to the Console for execution.',
  },
  console: {
    title: '2. Console & Terminal (Bottom-Left)',
    role: 'Live R command execution (> prompt) and printed answers',
    explanation:
      'Displays results, messages, warnings, and errors when R runs your code. Notice the Terminal tab beside it runs operating system commands (Git/PowerShell/Bash), not R.',
  },
  environment: {
    title: '3. Environment, History & Connections (Top-Right)',
    role: 'Live memory inspector for variables, vectors, and tables',
    explanation:
      'Shows every variable and dataset currently in RAM along with dimensions (e.g., 32 obs. of 11 variables). Click any table name here to open a spreadsheet preview.',
  },
  plots: {
    title: '4. Files, Plots, Packages, Help & Viewer (Bottom-Right)',
    role: 'Visual toolbox for charts, manuals (?func), and project files',
    explanation:
      'View static ggplot2/Base plots, browse project folders, install/check packages, read offline Help documentation (?mean), and preview interactive HTML widgets in Viewer.',
  },
};

export default function RStudioIdeExplorer() {
  const [activePane, setActivePane] = useState('source');
  const [rightBottomTab, setRightBottomTab] = useState('plots');
  const detail = PANE_DETAILS[activePane];

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 bg-slate-50 dark:bg-slate-900/70">
        <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
          Interactive RStudio Four-Pane Schematic — Click any quadrant to inspect its purpose
        </span>
        <span className="text-xs text-slate-500 dark:text-slate-400">
          Active: {detail.title}
        </span>
      </div>

      {/* 2x2 Interactive Quadrant Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:gap-px bg-slate-200 dark:bg-slate-800">
        {/* Top-Left: Source Editor */}
        <button
          type="button"
          onClick={() => setActivePane('source')}
          className={`text-left p-4 transition-colors cursor-pointer ${
            activePane === 'source'
              ? 'bg-blue-50/70 dark:bg-blue-950/35 ring-2 ring-inset ring-blue-600/60'
              : 'bg-white dark:bg-[#0D1322] hover:bg-slate-50 dark:hover:bg-slate-900/60'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 dark:text-blue-400">
              <Code2 className="w-3.5 h-3.5" /> Source Editor (analysis.R)
            </span>
            <span className="text-[11px] text-slate-400">Top-Left</span>
          </div>
          <pre className="text-xs font-mono text-slate-700 dark:text-slate-300 leading-5 overflow-x-auto">
{`1  # Calculate car efficiency
2  avg_mpg <- mean(mtcars$mpg)
3  plot(mtcars$wt, mtcars$mpg,
4       pch = 19, col = "#2563EB")`}
          </pre>
        </button>

        {/* Top-Right: Environment / History */}
        <button
          type="button"
          onClick={() => setActivePane('environment')}
          className={`text-left p-4 transition-colors cursor-pointer ${
            activePane === 'environment'
              ? 'bg-blue-50/70 dark:bg-blue-950/35 ring-2 ring-inset ring-blue-600/60'
              : 'bg-white dark:bg-[#0D1322] hover:bg-slate-50 dark:hover:bg-slate-900/60'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 dark:text-indigo-400">
              <Database className="w-3.5 h-3.5" /> Environment · History · Connections
            </span>
            <span className="text-[11px] text-slate-400">Top-Right</span>
          </div>
          <div className="space-y-1.5 text-xs font-mono text-slate-600 dark:text-slate-300 tabular-nums">
            <div className="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-1">
              <span>mtcars</span>
              <span className="text-slate-400">32 obs. of 11 variables</span>
            </div>
            <div className="flex justify-between">
              <span>avg_mpg</span>
              <span className="text-blue-600 dark:text-blue-400">20.09062</span>
            </div>
          </div>
        </button>

        {/* Bottom-Left: Console / Terminal */}
        <button
          type="button"
          onClick={() => setActivePane('console')}
          className={`text-left p-4 transition-colors cursor-pointer ${
            activePane === 'console'
              ? 'bg-blue-50/70 dark:bg-blue-950/35 ring-2 ring-inset ring-blue-600/60'
              : 'bg-white dark:bg-[#0D1322] hover:bg-slate-50 dark:hover:bg-slate-900/60'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              <Terminal className="w-3.5 h-3.5" /> Console · Terminal
            </span>
            <span className="text-[11px] text-slate-400">Bottom-Left</span>
          </div>
          <pre className="text-xs font-mono text-slate-700 dark:text-slate-300 leading-5">
{`> avg_mpg <- mean(mtcars$mpg)
> print(avg_mpg)
[1] 20.09062
> _`}
          </pre>
        </button>

        {/* Bottom-Right: Files / Plots / Help */}
        <div
          onClick={() => setActivePane('plots')}
          className={`p-4 transition-colors cursor-pointer ${
            activePane === 'plots'
              ? 'bg-blue-50/70 dark:bg-blue-950/35 ring-2 ring-inset ring-blue-600/60'
              : 'bg-white dark:bg-[#0D1322] hover:bg-slate-50 dark:hover:bg-slate-900/60'
          }`}
        >
          <div className="flex items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-1">
              {['plots', 'files', 'help'].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActivePane('plots');
                    setRightBottomTab(tab);
                  }}
                  className={`px-2 py-0.5 text-[11px] font-medium rounded capitalize cursor-pointer ${
                    rightBottomTab === tab
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <span className="text-[11px] text-slate-400">Bottom-Right</span>
          </div>

          {rightBottomTab === 'plots' && (
            <div className="h-28 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <ScatterChart margin={{ top: 4, right: 8, bottom: 0, left: -24 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.25)" />
                  <XAxis type="number" dataKey="wt" tick={{ fontSize: 10 }} />
                  <YAxis type="number" dataKey="mpg" tick={{ fontSize: 10 }} />
                  <Tooltip />
                  <Scatter data={SAMPLE_POINTS} fill="#2563EB" />
                </ScatterChart>
              </ResponsiveContainer>
            </div>
          )}
          {rightBottomTab === 'files' && (
            <div className="text-xs font-mono text-slate-600 dark:text-slate-300 space-y-1">
              <div className="flex items-center gap-1.5"><FolderOpen className="w-3.5 h-3.5 text-blue-500" /> data/sales.csv</div>
              <div className="flex items-center gap-1.5"><Code2 className="w-3.5 h-3.5 text-indigo-500" /> scripts/analysis.R</div>
              <div className="flex items-center gap-1.5"><BarChart3 className="w-3.5 h-3.5 text-emerald-500" /> r-project.Rproj</div>
            </div>
          )}
          {rightBottomTab === 'help' && (
            <div className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              <div className="font-mono font-semibold text-blue-600 dark:text-blue-400">mean &#123;base&#125;</div>
              Arithmetic Mean — Generic function for the (trimmed) arithmetic mean. Usage: <code className="font-mono">mean(x, na.rm = FALSE)</code>
            </div>
          )}
        </div>
      </div>

      {/* Selected Pane Explanation Footer */}
      <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50">
        <div className="text-sm font-semibold text-slate-900 dark:text-white">{detail.title}</div>
        <div className="text-xs text-blue-600 dark:text-blue-400 mt-0.5">{detail.role}</div>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
          {detail.explanation}
        </p>
      </div>
    </div>
  );
}
