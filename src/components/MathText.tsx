import React, { useEffect, useState } from 'react';

declare global {
  interface Window {
    katex?: {
      renderToString: (
        tex: string,
        options?: {
          displayMode?: boolean;
          throwOnError?: boolean;
          strict?: boolean;
        }
      ) => string;
    };
  }
}

interface MathTextProps {
  text: string;
  className?: string;
}

interface Token {
  type: 'text' | 'inline' | 'block';
  value: string;
}

function tokenizeMath(input: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  let textBuf = '';

  const flushText = () => {
    if (textBuf.length > 0) {
      tokens.push({ type: 'text', value: textBuf });
      textBuf = '';
    }
  };

  while (i < input.length) {
    if (input[i] === '\\' && input[i + 1] === '$') {
      textBuf += '$';
      i += 2;
      continue;
    }

    if (input[i] === '$' && input[i + 1] === '$') {
      const end = input.indexOf('$$', i + 2);
      if (end !== -1) {
        flushText();
        tokens.push({ type: 'block', value: input.slice(i + 2, end).trim() });
        i = end + 2;
        continue;
      }
    }

    if (input[i] === '$') {
      let end = i + 1;
      let found = -1;
      while (end < input.length) {
        if (input[end] === '\\') {
          end += 2;
          continue;
        }
        if (input[end] === '$') {
          found = end;
          break;
        }
        end++;
      }
      if (found !== -1 && found > i + 1) {
        flushText();
        tokens.push({ type: 'inline', value: input.slice(i + 1, found).trim() });
        i = found + 1;
        continue;
      }
    }

    textBuf += input[i];
    i++;
  }

  flushText();
  return tokens;
}

export const MathText: React.FC<MathTextProps> = ({ text, className = '' }) => {
  const [katexReady, setKatexReady] = useState<boolean>(() => Boolean(window.katex));

  useEffect(() => {
    if (window.katex) {
      setKatexReady(true);
      return;
    }
    let attempts = 0;
    const interval = setInterval(() => {
      attempts += 1;
      if (window.katex) {
        setKatexReady(true);
        clearInterval(interval);
      } else if (attempts >= 100) {
        clearInterval(interval);
      }
    }, 100);
    return () => clearInterval(interval);
  }, []);

  const tokens = tokenizeMath(text);

  return (
    <span className={`[overflow-wrap:anywhere] ${className}`}>
      {tokens.map((tok, idx) => {
        if (tok.type === 'text') {
          return (
            <React.Fragment key={idx}>
              {tok.value.split('\n').map((line, li, arr) => (
                <React.Fragment key={li}>
                  {line}
                  {li < arr.length - 1 && <br />}
                </React.Fragment>
              ))}
            </React.Fragment>
          );
        }

        if (!katexReady || !window.katex) {
          return (
            <span key={idx} className="font-mono text-sm">
              {tok.type === 'block' ? `$$${tok.value}$$` : `$${tok.value}$`}
            </span>
          );
        }

        const html = window.katex.renderToString(tok.value, {
          displayMode: tok.type === 'block',
          throwOnError: false,
          strict: false,
        });

        if (tok.type === 'block') {
          return (
            <span
              key={idx}
              className="my-2 block max-w-full overflow-x-auto py-1 text-center"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          );
        }

        return (
          <span
            key={idx}
            className="inline-block max-w-full overflow-x-auto no-scrollbar py-0.5 align-middle [&_span.katex]:text-[0.98em]"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      })}
    </span>
  );
};

function splitTopLevelFormulaClauses(rawFormula: string): string[] {
  const trimmed = rawFormula.trim().replace(/^\$\$|\$\$$/g, '').trim();
  if (!trimmed) return [];

  const parts: string[] = [];
  let buf = '';
  let braceDepth = 0;
  let parenDepth = 0;
  let bracketDepth = 0;
  let envDepth = 0;

  let i = 0;
  while (i < trimmed.length) {
    if (trimmed.startsWith('\\begin{', i)) {
      envDepth += 1;
      buf += '\\begin{';
      i += 7;
      continue;
    }
    if (trimmed.startsWith('\\end{', i)) {
      envDepth = Math.max(0, envDepth - 1);
      buf += '\\end{';
      i += 5;
      continue;
    }

    const ch = trimmed[i];

    if (ch === '\\') {
      // Top-level explicit LaTeX line break \\
      if (
        trimmed[i + 1] === '\\' &&
        braceDepth === 0 &&
        parenDepth === 0 &&
        bracketDepth === 0 &&
        envDepth === 0
      ) {
        const clean = buf.replace(/(\\quad|\\qquad|\\,|\\;)+$/g, '').trim();
        if (clean) parts.push(clean);
        buf = '';
        i += 2;
        continue;
      }
      buf += ch + (trimmed[i + 1] ?? '');
      i += 2;
      continue;
    }

    if (ch === '{') braceDepth += 1;
    else if (ch === '}') braceDepth = Math.max(0, braceDepth - 1);
    else if (ch === '(') parenDepth += 1;
    else if (ch === ')') parenDepth = Math.max(0, parenDepth - 1);
    else if (ch === '[') bracketDepth += 1;
    else if (ch === ']') bracketDepth = Math.max(0, bracketDepth - 1);

    const isTopLevel =
      braceDepth === 0 && parenDepth === 0 && bracketDepth === 0 && envDepth === 0;

    if (isTopLevel && (ch === ',' || ch === ';' || ch === '\n')) {
      const clean = buf.replace(/(\\quad|\\qquad|\\,|\\;)+$/g, '').trim();
      if (clean) {
        parts.push(clean + (ch === ';' ? '' : ''));
      }
      buf = '';
      i += 1;
      continue;
    }

    buf += ch;
    i += 1;
  }

  const tail = buf.replace(/^(\\quad|\\qquad|\\,|\\;)+|(\\quad|\\qquad|\\,|\\;)+$/g, '').trim();
  if (tail) parts.push(tail);

  return parts.length > 0 ? parts : [trimmed];
}

export const WrappingFormulaList: React.FC<{
  formula: string;
  className?: string;
}> = ({ formula, className = '' }) => {
  const clauses = splitTopLevelFormulaClauses(formula);

  return (
    <div
      className={`flex flex-wrap items-center gap-x-3 gap-y-2 leading-relaxed ${className}`}
    >
      {clauses.map((clause, idx) => (
        <span
          key={idx}
          className="inline-flex max-w-full flex-wrap items-center rounded-lg bg-white/8 px-2.5 py-1 text-[13px] sm:text-sm"
        >
          <MathText text={`$${clause}$`} />
        </span>
      ))}
    </div>
  );
};