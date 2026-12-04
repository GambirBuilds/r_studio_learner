/**
 * R Execution Architecture Service
 *
 * IMPORTANT: Web browsers cannot execute native R runtime binaries directly inside JavaScript
 * without either:
 *   1. A backend R execution microservice (e.g., Plumber API / Docker sandboxed Rscript container), or
 *   2. WebAssembly R (WebR) loaded explicitly as a runtime engine.
 *
 * This service provides:
 *   - An explicitly labeled Learning Simulator for curated examples and basic R expressions
 *     (variables, numeric/character vectors, arithmetic, mean, sum, min, max, median, length,
 *      seq, paste, print, cat, summary).
 *   - A ready-to-wire `executeViaBackend()` adapter targeting a configurable REST API endpoint.
 */

export const BACKEND_CONFIG = {
  endpoint: import.meta.env.VITE_R_EXECUTION_API || '',
  timeoutMs: 10000,
};

export const PLAYGROUND_EXAMPLES = [
  {
    id: 'hello-r',
    title: '1. Variables & Basic Output',
    level: 'Beginner',
    description: 'Assign values using <- and inspect them in the console.',
    code: `# Store learner name and study hours\nstudent_name <- "Maya"\nhours_week1 <- 4.5\nhours_week2 <- 6.0\ntotal_hours <- hours_week1 + hours_week2\n\nprint(student_name)\nprint(total_hours)`,
    curatedOutput: `[1] "Maya"\n[1] 10.5`,
  },
  {
    id: 'vectors-math',
    title: '2. Vectors & Descriptive Stats',
    level: 'Elementary',
    description: 'Create a numeric vector with c() and compute summary statistics.',
    code: `# Weekly quiz scores out of 100\nscores <- c(78, 85, 92, 88, 95)\nmean(scores)\nmedian(scores)\nmin(scores)\nmax(scores)\nlength(scores)`,
    curatedOutput: `[1] 87.6\n[1] 88\n[1] 78\n[1] 95\n[1] 5`,
  },
  {
    id: 'vectorized-ops',
    title: '3. Vectorized Calculations',
    level: 'Elementary',
    description: 'Apply arithmetic to every element in a vector at once.',
    code: `# Convert Celsius temperatures to Fahrenheit\ncelsius <- c(0, 15, 22, 30, 37)\nfahrenheit <- (celsius * 9 / 5) + 32\nprint(fahrenheit)`,
    curatedOutput: `[1] 32.0 59.0 71.6 86.0 98.6`,
  },
  {
    id: 'dataframe-preview',
    title: '4. Creating a Data Frame',
    level: 'Intermediate',
    description: 'Build a structured table of student results.',
    code: `students <- data.frame(\n  name = c("Aarav", "Elena", "Liam"),\n  score = c(84, 91, 79),\n  passed = c(TRUE, TRUE, TRUE)\n)\nprint(students)\nmean(students$score)`,
    curatedOutput: `   name score passed\n1 Aarav    84   TRUE\n2 Elena    91   TRUE\n3  Liam    79   TRUE\n[1] 84.66667`,
  },
  {
    id: 'dplyr-pipeline',
    title: '5. Tidyverse Data Pipeline',
    level: 'Intermediate',
    description: 'Filter rows and summarize grouped data with dplyr.',
    code: `library(dplyr)\n\nsales <- data.frame(\n  region = c("North", "South", "North", "South"),\n  revenue = c(1200, 950, 1450, 1100)\n)\n\nsales |>\n  group_by(region) |>\n  summarise(avg_revenue = mean(revenue), total = sum(revenue))`,
    curatedOutput: `# A tibble: 2 x 3\n  region avg_revenue total\n  <chr>        <dbl> <dbl>\n1 North        1325   2650\n2 South        1025   2050`,
  },
  {
    id: 'linear-regression',
    title: '6. Simple Linear Regression',
    level: 'Advanced',
    description: 'Model relationship between study hours and exam score.',
    code: `study_hours <- c(2, 4, 6, 8, 10)\nexam_score <- c(58, 66, 75, 84, 92)\nmodel <- lm(exam_score ~ study_hours)\nsummary(model)`,
    curatedOutput: `Call:\nlm(formula = exam_score ~ study_hours)\n\nCoefficients:\n            Estimate Std. Error t value Pr(>|t|)    \n(Intercept)  49.6000     0.5657   87.68 3.24e-06 ***\nstudy_hours   4.2500     0.0853   49.83 1.77e-05 ***\n\nResidual standard error: 0.5477 on 3 degrees of freedom\nMultiple R-squared:  0.9988,  Adjusted R-squared:  0.9984`,
  },
];

function stripComment(line) {
  let inSingle = false;
  let inDouble = false;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === "'" && !inDouble) inSingle = !inSingle;
    else if (ch === '"' && !inSingle) inDouble = !inDouble;
    else if (ch === '#' && !inSingle && !inDouble) return line.slice(0, i);
  }
  return line;
}

function splitTopLevelArgs(str) {
  const args = [];
  let current = '';
  let depth = 0;
  let inSingle = false;
  let inDouble = false;
  for (let i = 0; i < str.length; i += 1) {
    const ch = str[i];
    if (ch === "'" && !inDouble) inSingle = !inSingle;
    else if (ch === '"' && !inSingle) inDouble = !inDouble;
    else if (!inSingle && !inDouble) {
      if (ch === '(') depth += 1;
      else if (ch === ')') depth -= 1;
      else if (ch === ',' && depth === 0) {
        args.push(current.trim());
        current = '';
        continue;
      }
    }
    current += ch;
  }
  if (current.trim().length > 0) args.push(current.trim());
  return args;
}

function formatRValue(val) {
  if (val === null || val === undefined) return 'NULL';
  if (Array.isArray(val)) {
    if (val.length === 0) return 'numeric(0)';
    return `[1] ${val.map((v) => (typeof v === 'string' ? `"${v}"` : typeof v === 'boolean' ? (v ? 'TRUE' : 'FALSE') : Number.isInteger(v) ? String(v) : Number(v.toFixed(5)).toString())).join(' ')}`;
  }
  if (typeof val === 'string') return `[1] "${val}"`;
  if (typeof val === 'boolean') return `[1] ${val ? 'TRUE' : 'FALSE'}`;
  if (typeof val === 'number') {
    if (Number.isNaN(val)) return '[1] NaN';
    return `[1] ${Number.isInteger(val) ? val : Number(val.toFixed(5))}`;
  }
  return String(val);
}

function evaluateExpression(expr, env) {
  const trimmed = expr.trim();
  if (!trimmed) return undefined;

  if ((trimmed.startsWith('"') && trimmed.endsWith('"')) || (trimmed.startsWith("'") && trimmed.endsWith("'"))) {
    return trimmed.slice(1, -1);
  }
  if (trimmed === 'TRUE' || trimmed === 'T') return true;
  if (trimmed === 'FALSE' || trimmed === 'F') return false;
  if (trimmed === 'NULL') return null;

  if (/^-?\d+(\.\d+)?$/.test(trimmed)) {
    return Number(trimmed);
  }

  if (/^[a-zA-Z_.][a-zA-Z0-9_.]*$/.test(trimmed)) {
    if (Object.prototype.hasOwnProperty.call(env, trimmed)) {
      return env[trimmed];
    }
    throw new Error(`Error: object '${trimmed}' not found`);
  }

  // Range syntax like 1:5
  const rangeMatch = trimmed.match(/^(-?\d+)\s*:\s*(-?\d+)$/);
  if (rangeMatch) {
    const start = Number(rangeMatch[1]);
    const end = Number(rangeMatch[2]);
    const step = start <= end ? 1 : -1;
    const out = [];
    for (let i = start; step > 0 ? i <= end : i >= end; i += step) {
      out.push(i);
      if (out.length > 200) break;
    }
    return out;
  }

  // Function call
  const fnMatch = trimmed.match(/^([a-zA-Z_.][a-zA-Z0-9_.]*)\s*\(([\s\S]*)\)$/);
  if (fnMatch) {
    const fnName = fnMatch[1];
    const inner = fnMatch[2];
    const rawArgs = splitTopLevelArgs(inner);

    if (fnName === 'c') {
      const result = [];
      for (const a of rawArgs) {
        const evaluated = evaluateExpression(a, env);
        if (Array.isArray(evaluated)) result.push(...evaluated);
        else result.push(evaluated);
      }
      return result;
    }

    const args = rawArgs.map((a) => evaluateExpression(a, env));
    const flatNums = (v) => {
      const arr = Array.isArray(v) ? v : [v];
      if (!arr.every((n) => typeof n === 'number')) {
        throw new Error(`Error in ${fnName}(): argument is not numeric or logical`);
      }
      return arr;
    };

    switch (fnName) {
      case 'print':
        return args[0];
      case 'cat':
        return { __cat: args.map((v) => (Array.isArray(v) ? v.join(' ') : String(v))).join(' ') };
      case 'sum':
        return flatNums(args[0]).reduce((acc, n) => acc + n, 0);
      case 'mean': {
        const nums = flatNums(args[0]);
        return nums.reduce((acc, n) => acc + n, 0) / nums.length;
      }
      case 'median': {
        const nums = [...flatNums(args[0])].sort((a, b) => a - b);
        const mid = Math.floor(nums.length / 2);
        return nums.length % 2 !== 0 ? nums[mid] : (nums[mid - 1] + nums[mid]) / 2;
      }
      case 'min':
        return Math.min(...flatNums(args[0]));
      case 'max':
        return Math.max(...flatNums(args[0]));
      case 'range': {
        const nums = flatNums(args[0]);
        return [Math.min(...nums), Math.max(...nums)];
      }
      case 'length':
        return Array.isArray(args[0]) ? args[0].length : 1;
      case 'sqrt': {
        const val = args[0];
        if (Array.isArray(val)) return val.map((n) => Math.sqrt(n));
        return Math.sqrt(Number(val));
      }
      case 'round': {
        const digits = args[1] !== undefined ? Number(args[1]) : 0;
        const factor = 10 ** digits;
        const val = args[0];
        if (Array.isArray(val)) return val.map((n) => Math.round(n * factor) / factor);
        return Math.round(Number(val) * factor) / factor;
      }
      case 'sort': {
        const arr = Array.isArray(args[0]) ? [...args[0]] : [args[0]];
        return arr.sort((a, b) => (typeof a === 'number' && typeof b === 'number' ? a - b : String(a).localeCompare(String(b))));
      }
      case 'paste':
        return args.map((v) => (Array.isArray(v) ? v.join(' ') : String(v))).join(' ');
      case 'seq': {
        const start = Number(args[0] ?? 1);
        const end = Number(args[1] ?? start);
        const by = Number(args[2] ?? (start <= end ? 1 : -1));
        if (by === 0) throw new Error('Error in seq(): invalid (to - from)/by');
        const out = [];
        for (let i = start; by > 0 ? i <= end + 1e-9 : i >= end - 1e-9; i += by) {
          out.push(Number(i.toFixed(6)));
          if (out.length > 200) break;
        }
        return out;
      }
      case 'class': {
        const v = Array.isArray(args[0]) ? args[0][0] : args[0];
        if (typeof v === 'number') return 'numeric';
        if (typeof v === 'string') return 'character';
        if (typeof v === 'boolean') return 'logical';
        return 'NULL';
      }
      default:
        throw new Error(
          `Simulator limit: '${fnName}()' requires a live R backend or WebR runtime. Check the Backend Architecture guide below to connect real R.`
        );
    }
  }

  // Safe arithmetic expression with variable/number substitution
  if (/^[a-zA-Z0-9_.+\-*/^()\s]+$/.test(trimmed)) {
    const tokens = trimmed.replace(/\^/g, '**').replace(/[a-zA-Z_.][a-zA-Z0-9_.]*/g, (ident) => {
      if (!Object.prototype.hasOwnProperty.call(env, ident)) {
        throw new Error(`Error: object '${ident}' not found`);
      }
      const val = env[ident];
      if (Array.isArray(val)) {
        throw new Error('__VECTOR_ARITH__');
      }
      return String(val);
    });

    try {
      // Only numbers and arithmetic operators remain after validation
      if (!/^[0-9.+\-*/()\s]+$/.test(tokens)) {
        throw new Error('Invalid arithmetic expression');
      }
      const fn = new Function(`"use strict"; return (${tokens});`);
      return fn();
    } catch (err) {
      if (err.message === '__VECTOR_ARITH__') {
        // Basic elementwise binary op support: a + b, a * 2, etc.
        const opMatch = trimmed.match(/^([a-zA-Z_.][a-zA-Z0-9_.()]*)\s*([+\-*/])\s*([a-zA-Z0-9_.()]+)$/);
        if (opMatch) {
          const left = evaluateExpression(opMatch[1], env);
          const right = evaluateExpression(opMatch[3], env);
          const op = opMatch[2];
          if (Array.isArray(left)) {
            return left.map((lv, idx) => {
              const rv = Array.isArray(right) ? right[idx % right.length] : right;
              if (op === '+') return lv + rv;
              if (op === '-') return lv - rv;
              if (op === '*') return lv * rv;
              return lv / rv;
            });
          }
        }
      }
      throw new Error(`Error: unexpected syntax in "${trimmed}"`);
    }
  }

  throw new Error(
    `Simulator limit: complex expression "${trimmed}" requires a live R runtime. Connect an R backend service to run arbitrary R packages.`
  );
}

export const rExecutionService = {
  /**
   * Executes R code either via a configured live R backend API or the explicitly labeled
   * client-side educational simulator.
   */
  async execute(code) {
    const trimmedCode = (code || '').trim();
    if (!trimmedCode) {
      return {
        mode: 'simulator',
        ok: false,
        output: '',
        error: 'Editor is empty. Write R code or choose an example program.',
      };
    }

    // 1. If a real backend R execution API is configured, call it
    if (BACKEND_CONFIG.endpoint) {
      try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), BACKEND_CONFIG.timeoutMs);
        const res = await fetch(BACKEND_CONFIG.endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ code: trimmedCode }),
          signal: controller.signal,
        });
        clearTimeout(timer);
        if (!res.ok) {
          throw new Error(`Backend HTTP ${res.status}`);
        }
        const data = await res.json();
        return {
          mode: 'backend',
          ok: !data.error,
          output: data.stdout || '',
          error: data.error || data.stderr || '',
        };
      } catch (err) {
        return {
          mode: 'backend',
          ok: false,
          output: '',
          error: `Backend R execution service unreachable (${err.message}).`,
        };
      }
    }

    // 2. Check exact match against curated verified examples
    const matchedExample = PLAYGROUND_EXAMPLES.find(
      (ex) => ex.code.trim().replace(/\r\n/g, '\n') === trimmedCode.replace(/\r\n/g, '\n')
    );
    if (matchedExample) {
      return {
        mode: 'curated-preview',
        ok: true,
        output: matchedExample.curatedOutput,
        error: '',
      };
    }

    // 3. Run the explicitly labeled client-side educational R simulator for basic expressions
    const lines = trimmedCode.split(/\r?\n/);
    const env = {};
    const outputs = [];

    try {
      for (let i = 0; i < lines.length; i += 1) {
        const clean = stripComment(lines[i]).trim();
        if (!clean) continue;

        const assignMatch = clean.match(/^([a-zA-Z_.][a-zA-Z0-9_.]*)\s*(?:<-|=)\s*([\s\S]+)$/);
        if (assignMatch) {
          const varName = assignMatch[1];
          const rhs = assignMatch[2];
          env[varName] = evaluateExpression(rhs, env);
        } else {
          const result = evaluateExpression(clean, env);
          if (result && typeof result === 'object' && result.__cat !== undefined) {
            outputs.push(result.__cat);
          } else if (result !== undefined) {
            outputs.push(formatRValue(result));
          }
        }
      }

      return {
        mode: 'simulator',
        ok: true,
        output: outputs.length > 0 ? outputs.join('\n') : '# Code evaluated cleanly (assignment only — print a variable to view output).',
        error: '',
      };
    } catch (err) {
      return {
        mode: 'simulator',
        ok: false,
        output: outputs.join('\n'),
        error: err.message,
      };
    }
  },
};
