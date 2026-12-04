import { useState } from 'react';
import { Check, Copy, Play } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const KEYWORDS = new Set([
  'if',
  'else',
  'for',
  'while',
  'repeat',
  'break',
  'next',
  'function',
  'in',
  'return',
  'library',
  'require',
  'TRUE',
  'FALSE',
  'NULL',
  'NA',
  'NaN',
  'Inf',
]);

function tokenizeLine(line) {
  const tokens = [];
  let i = 0;

  while (i < line.length) {
    // Comments
    if (line[i] === '#') {
      tokens.push({ type: 'comment', text: line.slice(i) });
      break;
    }

    // Strings
    if (line[i] === '"' || line[i] === "'") {
      const quote = line[i];
      let j = i + 1;
      while (j < line.length && line[j] !== quote) {
        if (line[j] === '\\') j += 1;
        j += 1;
      }
      tokens.push({ type: 'string', text: line.slice(i, j + 1) });
      i = j + 1;
      continue;
    }

    // Assignment or Pipe operators
    if (line.slice(i, i + 2) === '<-' || line.slice(i, i + 2) === '|>' || line.slice(i, i + 3) === '%>%') {
      const op = line.slice(i, i + 3) === '%>%' ? '%>%' : line.slice(i, i + 2);
      tokens.push({ type: 'operator', text: op });
      i += op.length;
      continue;
    }

    // Numbers
    if (/\d/.test(line[i]) && (i === 0 || !/[a-zA-Z_.]/.test(line[i - 1]))) {
      let j = i;
      while (j < line.length && /[\d.]/.test(line[j])) j += 1;
      tokens.push({ type: 'number', text: line.slice(i, j) });
      i = j;
      continue;
    }

    // Identifiers & keywords & function calls
    if (/[a-zA-Z_.]/.test(line[i])) {
      let j = i;
      while (j < line.length && /[a-zA-Z0-9_.]/.test(line[j])) j += 1;
      const word = line.slice(i, j);
      const isCall = line[j] === '(';
      if (KEYWORDS.has(word)) {
        tokens.push({ type: 'keyword', text: word });
      } else if (isCall) {
        tokens.push({ type: 'function', text: word });
      } else {
        tokens.push({ type: 'plain', text: word });
      }
      i = j;
      continue;
    }

    tokens.push({ type: 'plain', text: line[i] });
    i += 1;
  }

  return tokens;
}

const TOKEN_CLASSES = {
  comment: 'text-slate-500 dark:text-slate-400 italic',
  string: 'text-emerald-700 dark:text-emerald-400',
  operator: 'text-indigo-600 dark:text-indigo-400 font-semibold',
  number: 'text-amber-700 dark:text-amber-300',
  keyword: 'text-blue-700 dark:text-blue-400 font-semibold',
  function: 'text-violet-700 dark:text-violet-300',
  plain: 'text-slate-800 dark:text-slate-200',
};

export default function RCodeBlock({
  code,
  title = 'R Script',
  showLineNumbers = true,
  allowPlayground = true,
}) {
  const [copied, setCopied] = useState(false);
  const navigate = useNavigate();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleTryInPlayground = () => {
    navigate('/practice', { state: { starterCode: code, tab: 'playground' } });
  };

  const lines = (code || '').split('\n');

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0D1322] overflow-hidden">
      <div className="flex items-center justify-between gap-4 px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/70">
        <span className="text-xs font-medium text-slate-600 dark:text-slate-400 truncate">
          {title}
        </span>
        <div className="flex items-center gap-2 shrink-0">
          {allowPlayground && (
            <button
              type="button"
              onClick={handleTryInPlayground}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md text-blue-700 dark:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-950/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              Try in Playground
            </button>
          )}
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
      </div>

      <div className="p-4 overflow-x-auto text-[13px] leading-6 font-mono">
        {lines.map((line, idx) => {
          const tokens = tokenizeLine(line);
          return (
            <div key={idx} className="flex">
              {showLineNumbers && (
                <span className="select-none w-8 shrink-0 text-right pr-4 text-slate-400 dark:text-slate-600 tabular-nums">
                  {idx + 1}
                </span>
              )}
              <span className="whitespace-pre">
                {tokens.length === 0 ? ' ' : tokens.map((tok, tIdx) => (
                  <span key={tIdx} className={TOKEN_CLASSES[tok.type]}>
                    {tok.text}
                  </span>
                ))}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
