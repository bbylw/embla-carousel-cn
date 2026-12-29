import { useState, type ReactNode } from "react";

async function copyText(text: string): Promise<void> {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch {
      // fallback below
    }
  }
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  document.execCommand("copy");
  document.body.removeChild(ta);
}

const KEYWORDS = new Set([
  "import",
  "from",
  "export",
  "default",
  "const",
  "let",
  "var",
  "function",
  "return",
  "new",
  "true",
  "false",
  "null",
  "undefined",
  "if",
  "else",
  "for",
  "while",
  "type",
  "interface",
  "as",
  "typeof",
  "extends",
  "async",
  "await",
  "use",
  "script",
  "setup",
]);

function highlightCode(code: string): ReactNode[] {
  const tokenRe =
    /(\/\/[^\n]*|#[^\n]*|\/\*[\s\S]*?\*\/)|('[^'\n]*'|"[^"\n]*"|`[^`\n]*`)|(<\/?[a-zA-Z][\w-]*)|(\b\d+(?:\.\d+)?\b)|([a-zA-Z_$][\w$-]*)/g;
  const out: ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = tokenRe.exec(code)) !== null) {
    if (m.index > last) out.push(code.slice(last, m.index));
    const full = m[0];
    if (m[1]) {
      out.push(
        <span key={k++} className="tk-com">
          {full}
        </span>,
      );
    } else if (m[2]) {
      out.push(
        <span key={k++} className="tk-str">
          {full}
        </span>,
      );
    } else if (m[3]) {
      out.push(
        <span key={k++} className="tk-tag">
          {full}
        </span>,
      );
    } else if (m[4]) {
      out.push(
        <span key={k++} className="tk-num">
          {full}
        </span>,
      );
    } else if (m[5]) {
      if (KEYWORDS.has(full))
        out.push(
          <span key={k++} className="tk-kw">
            {full}
          </span>,
        );
      else if (
        /^(EmblaCarousel|Autoplay|AutoScroll|AutoHeight|AutoHeight|ClassNames|Fade|WheelGesturesPlugin|useEmblaCarousel|useCallback|useEffect|useState|useRef)$/.test(
          full,
        )
      )
        out.push(
          <span key={k++} className="tk-fn">
            {full}
          </span>,
        );
      else out.push(full);
    }
    last = m.index + full.length;
  }
  if (last < code.length) out.push(code.slice(last));
  return out;
}

interface CodeBlockProps {
  code: string;
  label?: string;
  maxHeight?: number | string;
  compact?: boolean;
}

export function CodeBlock({ code, label, maxHeight, compact = false }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const [wrap, setWrap] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth <= 640 : false,
  );

  async function handleCopy() {
    await copyText(code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div className={`code-block ${compact ? "code-block--compact" : ""}`}>
      {(label !== undefined || code) && (
        <div className="code-block__bar">
          <span className="code-block__label">{label ?? "CODE"}</span>
          <div className="code-block__tools">
            <button
              type="button"
              className={`code-wrap-btn ${wrap ? "is-on" : ""}`}
              onClick={() => setWrap((v) => !v)}
              aria-pressed={wrap}
              title={wrap ? "关闭自动折行" : "开启自动折行"}
            >
              折行
            </button>
            <button
              type="button"
              className={`code-copy ${copied ? "is-copied" : ""}`}
              onClick={handleCopy}
              aria-label={copied ? "已复制代码" : "复制代码"}
            >
              {copied ? "已复制" : "复制"}
            </button>
          </div>
        </div>
      )}
      <pre
        style={{
          ...(maxHeight ? { maxHeight } : {}),
          whiteSpace: wrap ? "pre-wrap" : "pre",
          overflowWrap: wrap ? "anywhere" : "normal",
        }}
      >
        <code>{highlightCode(code)}</code>
      </pre>
    </div>
  );
}
