import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Download } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { GUIDED_PROJECTS } from '../data/projects';
import RCodeBlock from '../components/common/RCodeBlock';

function downloadCsvFromRows(filename, rows) {
  if (!rows || rows.length === 0) return;
  const headers = Object.keys(rows[0]);
  const lines = [
    headers.join(','),
    ...rows.map((r) => headers.map((h) => r[h]).join(',')),
  ];
  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export default function Projects() {
  const location = useLocation();
  const [selectedId, setSelectedId] = useState(GUIDED_PROJECTS[0].id);

  useEffect(() => {
    const hashId = (location.hash || '').replace('#', '');
    if (hashId && GUIDED_PROJECTS.some((p) => p.id === hashId)) {
      setSelectedId(hashId);
    }
  }, [location.hash]);

  const project = GUIDED_PROJECTS.find((p) => p.id === selectedId) || GUIDED_PROJECTS[0];
  const previewHeaders = project.datasetPreview.length > 0 ? Object.keys(project.datasetPreview[0]) : [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="max-w-3xl mb-8">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
          10 Guided Real-World R Projects
        </h1>
        <p className="mt-2 text-slate-600 dark:text-slate-300 leading-relaxed">
          Apply RStudio, data cleaning, ggplot2 visualization, statistical testing, regression, and Shiny dashboards across realistic datasets you can download and run locally.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Project Selector Sidebar */}
        <aside className="lg:col-span-4 space-y-2.5">
          {GUIDED_PROJECTS.map((p) => {
            const active = p.id === project.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedId(p.id)}
                className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                  active
                    ? 'border-blue-600 bg-blue-50/70 dark:bg-blue-950/40'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] hover:border-blue-400'
                }`}
              >
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Project {p.number} · {p.domain} · {p.level}
                </div>
                <div className="font-display text-sm font-semibold text-slate-900 dark:text-white mt-0.5">
                  {p.title}
                </div>
              </button>
            );
          })}
        </aside>

        {/* Active Project Detail */}
        <div className="lg:col-span-8 space-y-6">
          <div className="p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322]">
            <div className="text-xs font-medium text-blue-600 dark:text-blue-400">
              Project {project.number} · {project.domain} · {project.level}
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
              {project.title}
            </h2>

            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5 pt-5 border-t border-slate-100 dark:border-slate-800">
              <div>
                <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400">Objective</h3>
                <p className="mt-1 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {project.objective}
                </p>
              </div>
              <div>
                <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400">Problem Statement</h3>
                <p className="mt-1 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {project.problemStatement}
                </p>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400">
              Tools & Packages: <span className="font-mono text-slate-800 dark:text-slate-200">{project.tools.join(' · ')}</span>
            </div>
          </div>

          {/* Dataset Preview + CSV Download */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                Sample Dataset: <code className="font-mono">{project.datasetName}</code>
              </span>
              <button
                type="button"
                onClick={() => downloadCsvFromRows(project.datasetName, project.datasetPreview)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Download Sample CSV
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40">
                    {previewHeaders.map((h) => (
                      <th key={h} className="px-4 py-2.5 font-mono text-xs text-slate-600 dark:text-slate-300">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70 font-mono tabular-nums text-xs">
                  {project.datasetPreview.map((row, rIdx) => (
                    <tr key={rIdx}>
                      {previewHeaders.map((h) => (
                        <td key={h} className="px-4 py-2 text-slate-700 dark:text-slate-300">
                          {String(row[h])}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Step-by-Step Instructions */}
          <div className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322]">
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-3">
              Step-by-Step Instructions
            </h3>
            <ol className="space-y-2 text-sm text-slate-700 dark:text-slate-300 list-decimal pl-5">
              {project.steps.map((s, idx) => (
                <li key={idx}>{s}</li>
              ))}
            </ol>
          </div>

          {/* Complete R Code */}
          <RCodeBlock code={project.code} title={`${project.id}.R`} />

          {/* Section Explanations */}
          <div className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] space-y-3">
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Explanation of Key Code Sections
            </h3>
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {project.sectionExplanations.map((item, idx) => (
                <div key={idx} className="py-2.5">
                  <code className="text-xs font-mono text-blue-600 dark:text-blue-400">{item.section}</code>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Expected Output + Interactive Result Visualization */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-900 text-slate-100 font-mono text-xs">
              <div className="text-slate-400 mb-2">Expected Output Summary:</div>
              <pre className="whitespace-pre-wrap text-emerald-400 leading-5">{project.expectedOutput}</pre>
            </div>

            <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322]">
              <div className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-3">
                {project.chartTitle}
              </div>
              <div className="h-48 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  {project.chartType === 'line' ? (
                    <LineChart data={project.chartData} margin={{ top: 5, right: 12, bottom: 0, left: -18 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                      <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                      <YAxis tick={{ fontSize: 11 }} />
                      <Tooltip />
                      <Line type="monotone" dataKey={project.chartKey} stroke="#2563EB" strokeWidth={2.5} />
                    </LineChart>
                  ) : (
                    <BarChart data={project.chartData} margin={{ top: 5, right: 12, bottom: 0, left: -18 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                      <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                      <YAxis tick={{ fontSize: 11 }} />
                      <Tooltip />
                      <Bar dataKey={project.chartKey} fill="#2563EB" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  )}
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Interpretation & Conclusion */}
          <div className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] space-y-4">
            <div>
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Interpretation
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {project.interpretation}
              </p>
            </div>
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Final Conclusion & Action Plan
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {project.conclusion}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
