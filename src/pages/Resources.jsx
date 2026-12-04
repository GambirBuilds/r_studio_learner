import { Download, ExternalLink } from 'lucide-react';
import {
  CHEAT_SHEETS,
  DOWNLOADABLE_DATASETS,
  KEYBOARD_SHORTCUTS,
  OFFICIAL_DOCUMENTATION_LINKS,
} from '../data/resources';

function downloadCsv(filename, csvText) {
  const blob = new Blob([csvText], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export default function Resources() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <div className="max-w-3xl">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
          R & RStudio Resource Center
        </h1>
        <p className="mt-2 text-slate-600 dark:text-slate-300 leading-relaxed">
          Verified official documentation links, downloadable practice CSV datasets, keyboard shortcuts, and quick-reference cheat sheets.
        </p>
      </div>

      {/* 1. Official Documentation Links */}
      <section>
        <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white mb-5">
          Official Documentation & Manuals
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {OFFICIAL_DOCUMENTATION_LINKS.map((doc) => (
            <a
              key={doc.id}
              href={doc.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] hover:border-blue-500/60 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="text-xs font-medium text-blue-600 dark:text-blue-400">
                  {doc.category}
                </div>
                <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white mt-1 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                  {doc.title}
                </h3>
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {doc.description}
                </p>
              </div>
              <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400">
                <span>Open Official Docs</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* 2. Downloadable Practice Datasets */}
      <section>
        <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white mb-5">
          Downloadable Practice Datasets (CSV)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {DOWNLOADABLE_DATASETS.map((ds) => (
            <div
              key={ds.id}
              className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <div className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                  {ds.filename} · {ds.rows} rows · {ds.columns} columns
                </div>
                <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white mt-1">
                  {ds.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  {ds.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() => downloadCsv(ds.filename, ds.csvContent)}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Download CSV
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Keyboard Shortcuts */}
      <section>
        <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white mb-5">
          RStudio Keyboard Shortcuts Reference
        </h2>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70">
                  <th className="px-4 py-3 text-xs font-semibold text-slate-600 dark:text-slate-300">Action</th>
                  <th className="px-4 py-3 text-xs font-semibold text-slate-600 dark:text-slate-300">Windows / Linux</th>
                  <th className="px-4 py-3 text-xs font-semibold text-slate-600 dark:text-slate-300">macOS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                {KEYBOARD_SHORTCUTS.map((row) => (
                  <tr key={row.action}>
                    <td className="px-4 py-2.5 text-slate-800 dark:text-slate-200">{row.action}</td>
                    <td className="px-4 py-2.5 font-mono text-xs text-blue-700 dark:text-blue-400">{row.windows}</td>
                    <td className="px-4 py-2.5 font-mono text-xs text-indigo-700 dark:text-indigo-400">{row.mac}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. Beginner & Advanced Cheat Sheets */}
      <section>
        <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white mb-5">
          Beginner & Advanced R Cheat Sheets
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {CHEAT_SHEETS.map((sheet) => (
            <div
              key={sheet.id}
              className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] space-y-5"
            >
              <div>
                <div className="text-xs font-medium text-blue-600 dark:text-blue-400">{sheet.level}</div>
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white mt-0.5">
                  {sheet.title}
                </h3>
              </div>

              {sheet.sections.map((sec) => (
                <div key={sec.heading}>
                  <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                    {sec.heading}
                  </h4>
                  <ul className="divide-y divide-slate-100 dark:divide-slate-800/70 text-xs">
                    {sec.items.map(([cmd, desc]) => (
                      <li key={cmd} className="py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                        <code className="font-mono text-blue-700 dark:text-blue-300">{cmd}</code>
                        <span className="text-slate-600 dark:text-slate-400">{desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
