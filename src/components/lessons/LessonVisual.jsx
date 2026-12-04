import { useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import RStudioIdeExplorer from './RStudioIdeExplorer';

export default function LessonVisual({ visual }) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  if (!visual) return null;

  if (visual.type === 'rstudio_ide') {
    return <RStudioIdeExplorer />;
  }

  if (visual.type === 'table') {
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-white dark:bg-[#0D1322]">
        <div className="px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 text-xs font-semibold text-slate-700 dark:text-slate-300">
          {visual.caption}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/40">
                {visual.headers.map((h) => (
                  <th key={h} className="px-4 py-2.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
              {visual.rows.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30">
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`px-4 py-2.5 text-slate-700 dark:text-slate-300 tabular-nums ${
                        cIdx === 0 ? 'font-medium text-slate-900 dark:text-white' : ''
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (visual.type === 'comparison') {
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-white dark:bg-[#0D1322]">
        <div className="px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 text-xs font-semibold text-slate-700 dark:text-slate-300">
          {visual.caption}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-200 dark:divide-slate-800">
          <div className="p-5">
            <h4 className="text-sm font-semibold text-blue-700 dark:text-blue-400 mb-3">
              {visual.leftTitle}
            </h4>
            <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
              {visual.leftItems.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-blue-600 dark:text-blue-400 font-semibold mt-0.5">·</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="p-5">
            <h4 className="text-sm font-semibold text-indigo-700 dark:text-indigo-400 mb-3">
              {visual.rightTitle}
            </h4>
            <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
              {visual.rightItems.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-indigo-600 dark:text-indigo-400 font-semibold mt-0.5">·</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    );
  }

  if (visual.type === 'vector_boxes') {
    const active = visual.items[selectedIndex] || visual.items[0];
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] p-5">
        <div className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-4">
          {visual.caption} — Click any cell to inspect 1-based indexing
        </div>
        <div className="flex flex-wrap gap-2.5">
          {visual.items.map((item, idx) => (
            <button
              key={item.index}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={`min-w-16 px-4 py-3 rounded-lg border text-center transition-colors cursor-pointer ${
                selectedIndex === idx
                  ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300'
                  : 'border-slate-200 dark:border-slate-700 hover:border-blue-400 text-slate-800 dark:text-slate-200'
              }`}
            >
              <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">{item.index}</div>
              <div className="text-base font-mono font-semibold tabular-nums mt-0.5">{item.value}</div>
            </button>
          ))}
        </div>
        <div className="mt-4 text-xs font-mono text-slate-600 dark:text-slate-300">
          temps_c{active.index} returns <span className="font-semibold text-blue-600 dark:text-blue-400">{active.value}</span>
        </div>
      </div>
    );
  }

  if (visual.type === 'recharts_scatter') {
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] p-5">
        <div className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-4">
          {visual.caption}
        </div>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 10, right: 20, bottom: 16, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.25)" />
              <XAxis type="number" dataKey="x" name={visual.xLabel} tick={{ fontSize: 12 }} />
              <YAxis type="number" dataKey="y" name={visual.yLabel} tick={{ fontSize: 12 }} />
              <Tooltip cursor={{ strokeDasharray: '3 3' }} />
              <Scatter name="Vehicles" data={visual.data} fill="#2563EB" />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </div>
    );
  }

  if (visual.type === 'recharts_area') {
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] p-5">
        <div className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-4">
          {visual.caption}
        </div>
        <div className="h-60 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={visual.data} margin={{ top: 10, right: 20, bottom: 10, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.25)" />
              <XAxis dataKey="x" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Area type="monotone" dataKey="y" stroke="#2563EB" fill="#3B82F6" fillOpacity={0.25} strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    );
  }

  if (visual.type === 'recharts_line') {
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] p-5">
        <div className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-4">
          {visual.caption}
        </div>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={visual.data} margin={{ top: 10, right: 20, bottom: 10, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.25)" />
              <XAxis dataKey="x" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Line type="monotone" dataKey="observed" name="Observed Revenue" stroke="#2563EB" strokeWidth={2.5} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="trend" name="Underlying Trend" stroke="#7C3AED" strokeWidth={2} strokeDasharray="5 5" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    );
  }

  return null;
}
