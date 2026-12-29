import { useRef, useState } from "react";
import { quickStartSnippets } from "../data/snippets";
import { CodeBlock } from "./CodeBlock";

const FRAMEWORKS = [
  { id: "vanilla", label: "Vanilla JS", mono: "JS / TS" },
  { id: "react", label: "React", mono: "useEmblaCarousel" },
  { id: "vue", label: "Vue", mono: "Vue 3" },
  { id: "svelte", label: "Svelte", mono: "Action" },
  { id: "solid", label: "Solid", mono: "Solid JS" },
  { id: "cdn", label: "CDN", mono: "UMD" },
];

const STEPS = [
  {
    id: "install",
    idx: "01",
    title: "安装核心包",
    desc: "核心包名统一为 embla-carousel，框架绑定是独立的轻量包。",
  },
  {
    id: "structure",
    idx: "02",
    title: "搭建三层 DOM 结构",
    desc: "视口（裁剪）、轨道（弹性排列）、幻灯片（弹性伸缩）缺一不可。",
  },
  {
    id: "api",
    idx: "03",
    title: "初始化并拿到 API 实例",
    desc: "把视口元素引用交给 Embla，即可调用 scrollNext、scrollTo 或订阅事件。",
  },
  {
    id: "style",
    idx: "04",
    title: "加上三行必需样式",
    desc: "overflow: hidden、display: flex、flex: 0 0 100% 是让物理引擎跑起来的地基。",
  },
] as const;

type StepId = (typeof STEPS)[number]["id"];

export function QuickStart() {
  const [fw, setFw] = useState("react");
  const [pm, setPm] = useState<"pnpm" | "npm">("pnpm");
  const [step, setStep] = useState<StepId>("install");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const set = quickStartSnippets[fw] ?? quickStartSnippets.react;
  const isCdn = fw === "cdn";

  function codeForStep(s: StepId): { code: string; label: string; note: string } {
    switch (s) {
      case "install":
        return {
          code: isCdn ? set.installPnpm : pm === "pnpm" ? set.installPnpm : set.installNpm,
          label: isCdn ? "HTML · <script> 引入" : `${pm.toUpperCase()} 安装命令`,
          note: isCdn
            ? "CDN 方式通过 window.EmblaCarousel 全局对象暴露构造函数，无需任何打包工具即可在 HTML 中直接运行。"
            : pm === "pnpm"
              ? "本项目同样使用 pnpm + Vite+ 构建，安装后直接在模块入口导入即可。"
              : "如果你使用 npm，替换为对应的 npm install 命令。",
        };
      case "structure":
        return {
          code: set.structure,
          label: `HTML / 组件结构 · ${fw}`,
          note: "请记住三层结构职责：.embla__viewport 负责 overflow: hidden 裁剪溢出内容；.embla__container 负责 display: flex 排列；.embla__slide 负责单项宽度。",
        };
      case "api":
        return {
          code: set.api,
          label: `初始化与 API 调用 · ${fw}`,
          note:
            fw === "vanilla"
              ? "Vanilla JS 初始化函数返回的就是 emblaApi 实例本身。"
              : isCdn
                ? "直接在 script 标签内选中视口节点并调用 EmblaCarousel(node, options)。"
                : `官方 ${fw} 绑定返回一个 ref（挂载到 viewport 上）与响应式的 emblaApi 实例。`,
        };
      case "style":
        return {
          code: `/* 必需的基础样式（LESS / CSS 通用） */\n${set.style || `.embla {\n  overflow: hidden;\n}\n.embla__container {\n  display: flex;\n}\n.embla__slide {\n  flex: 0 0 100%;\n  min-width: 0;\n}`}\n\n/* 多列布局示例：每张占视口宽度的 1/3 */\n.embla__slide--third {\n  flex: 0 0 33.333%;\n  min-width: 0;\n}`,
          label: "基础 CSS 样式",
          note: "在 .less 官方片段之外，幻灯片必须显式声明 min-width: 0，否则 flex 项目会被图片固有宽度撑开导致无法滚动。",
        };
    }
  }

  const currentCode = codeForStep(step);

  function handleTabKey(e: React.KeyboardEvent<HTMLButtonElement>, idx: number) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft" && e.key !== "Home" && e.key !== "End")
      return;
    e.preventDefault();
    let next = idx;
    if (e.key === "ArrowRight") next = (idx + 1) % FRAMEWORKS.length;
    if (e.key === "ArrowLeft") next = (idx - 1 + FRAMEWORKS.length) % FRAMEWORKS.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = FRAMEWORKS.length - 1;
    setFw(FRAMEWORKS[next].id);
    tabRefs.current[next]?.focus();
  }

  return (
    <section className="section section--start" id="start">
      <div className="wrap">
        <div className="section-head">
          <div className="section-head__meta">
            <span className="mono section-index">05</span>
            <span className="mono section-eyebrow">GET STARTED</span>
          </div>
          <div className="section-head__grid">
            <h2 className="section-title">
              三分钟，<span className="grad-text">让它在你的项目里滑起来</span>
            </h2>
            <p className="section-lede">
              无论你使用 Vanilla JavaScript、TypeScript、React、Vue、Svelte 还是 Solid，Embla
              都有官方原生绑定。以下代码片段与官方文档保持一致。
            </p>
          </div>
        </div>

        <div className="qs-bar">
          <div className="qs-tabs" role="tablist" aria-label="选择框架">
            {FRAMEWORKS.map((f, i) => (
              <button
                key={f.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                aria-selected={fw === f.id}
                tabIndex={fw === f.id ? 0 : -1}
                className={`qs-tab ${fw === f.id ? "is-active" : ""}`}
                onClick={() => setFw(f.id)}
                onKeyDown={(e) => handleTabKey(e, i)}
              >
                <strong>{f.label}</strong>
                <span className="mono">{f.mono}</span>
              </button>
            ))}
          </div>

          {!isCdn && (
            <div className="pm-switch" role="group" aria-label="包管理器">
              {(["pnpm", "npm"] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  className={pm === p ? "is-on" : ""}
                  onClick={() => setPm(p)}
                  aria-pressed={pm === p}
                >
                  {p}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="qs-layout">
          <div className="qs-steps">
            {STEPS.map((s) => (
              <button
                key={s.id}
                type="button"
                className={`qs-step ${step === s.id ? "is-active" : ""}`}
                onClick={() => setStep(s.id)}
              >
                <span className="mono qs-step__idx">{s.idx}</span>
                <div className="qs-step__text">
                  <strong>{s.title}</strong>
                  <p>{s.desc}</p>
                </div>
              </button>
            ))}

            <div className="qs-rule-box">
              <span className="mono">REQUIRED CSS 黄金法则</span>
              <pre>
                <code>{`.embla { overflow: hidden; }
.embla__container { display: flex; }
.embla__slide { flex: 0 0 100%; min-width: 0; }`}</code>
              </pre>
            </div>
          </div>

          <div className="qs-code-panel">
            <CodeBlock code={currentCode.code} label={currentCode.label} maxHeight={520} />
            <p className="qs-code-note">{currentCode.note}</p>
            {!isCdn && step === "install" && (
              <div className="qs-plugin-addon">
                <span className="mono">加装官方插件示例</span>
                <CodeBlock
                  code={set.pluginInstall || "pnpm add embla-carousel-autoplay"}
                  label="Plugin"
                  compact
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
