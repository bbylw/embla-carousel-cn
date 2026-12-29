import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import type { EmblaOptionsType } from "embla-carousel";
import { CodeBlock } from "./CodeBlock";
import { useDotButton, usePrevNextButtons } from "../lib/carouselHooks";

interface LabConfig {
  align: "start" | "center" | "end";
  axis: "x" | "y";
  loop: boolean;
  dragFree: boolean;
  skipSnaps: boolean;
  slidesToScroll: number;
  duration: number;
  containScroll: "trimSnaps" | "keepSnaps" | false;
}

const DEFAULT_CONFIG: LabConfig = {
  align: "start",
  axis: "x",
  loop: false,
  dragFree: false,
  skipSnaps: false,
  slidesToScroll: 1,
  duration: 25,
  containScroll: "trimSnaps",
};

const PRESETS: { name: string; desc: string; value: Partial<LabConfig> }[] = [
  { name: "经典吸附", desc: "默认对齐 · 逐张翻页", value: { ...DEFAULT_CONFIG } },
  {
    name: "自由惯性",
    desc: "dragFree · 顺滑滑行",
    value: {
      align: "start",
      axis: "x",
      loop: true,
      dragFree: true,
      skipSnaps: false,
      slidesToScroll: 1,
      duration: 28,
      containScroll: false,
    },
  },
  {
    name: "居中画廊",
    desc: "center + loop 循环",
    value: {
      align: "center",
      axis: "x",
      loop: true,
      dragFree: false,
      skipSnaps: false,
      slidesToScroll: 1,
      duration: 30,
      containScroll: "trimSnaps",
    },
  },
  {
    name: "双列步进",
    desc: "一次跨 2 张卡片",
    value: {
      align: "start",
      axis: "x",
      loop: false,
      dragFree: false,
      skipSnaps: false,
      slidesToScroll: 2,
      duration: 25,
      containScroll: "trimSnaps",
    },
  },
  {
    name: "纵向翻阅",
    desc: "axis: y 垂直轮播",
    value: {
      align: "start",
      axis: "y",
      loop: true,
      dragFree: false,
      skipSnaps: true,
      slidesToScroll: 1,
      duration: 26,
      containScroll: "trimSnaps",
    },
  },
];

const CARD_HUES = [
  { bg1: "#1d2c4d", bg2: "#2f5aa8", accent: "#8ab4f8", label: "Ultramarine" },
  { bg1: "#2d2347", bg2: "#5b438e", accent: "#c1a8e2", label: "Lavender" },
  { bg1: "#143334", bg2: "#236b6e", accent: "#88babf", label: "Lagoon" },
  { bg1: "#2d2434", bg2: "#593a63", accent: "#d7b4f8", label: "Amethyst" },
];

const SLIDE_TAGS = [
  "构图起点",
  "视觉重心",
  "光影过渡",
  "景深层次",
  "肌理细节",
  "色彩呼应",
  "平衡留白",
  "叙事高潮",
  "视线引导",
  "节奏停顿",
  "情绪延申",
  "余韵收尾",
];

interface LogItem {
  id: number;
  type: string;
  time: string;
  detail: string;
  count: number;
}

export function Playground() {
  const [config, setConfig] = useState<LabConfig>(DEFAULT_CONFIG);
  const [activePreset, setActivePreset] = useState<string>("经典吸附");
  const [codeLang, setCodeLang] = useState<"js" | "react">("js");
  const [logs, setLogs] = useState<LogItem[]>([]);
  const [logPaused, setLogPaused] = useState(false);

  const options = useMemo<EmblaOptionsType>(
    () => ({
      align: config.align,
      axis: config.axis,
      loop: config.loop,
      dragFree: config.dragFree,
      skipSnaps: config.skipSnaps,
      slidesToScroll: config.slidesToScroll,
      duration: config.duration,
      containScroll: config.containScroll,
    }),
    [config],
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(options, []);
  const { prevBtnDisabled, nextBtnDisabled, onPrevButtonClick, onNextButtonClick } =
    usePrevNextButtons(emblaApi);
  const { selectedIndex, scrollSnaps, onDotButtonClick } = useDotButton(emblaApi);

  const logId = useRef(0);
  const logPausedRef = useRef(false);
  const flushTimer = useRef<number | null>(null);
  const pendingLogs = useRef<LogItem[]>([]);

  const flushLogs = useCallback(() => {
    flushTimer.current = null;
    if (pendingLogs.current.length === 0) return;
    const batch = pendingLogs.current.splice(0);
    setLogs((prev) => [...batch.reverse(), ...prev].slice(0, 24));
  }, []);

  const pushLog = useCallback(
    (type: string, detail: string) => {
      if (logPausedRef.current) return;
      const now = new Date();
      const time = `${String(now.getMinutes()).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}.${String(now.getMilliseconds()).padStart(3, "0").slice(0, 2)}`;

      if (type === "scroll") {
        // merge high-frequency scroll bursts into the newest pending or visible entry
        const pendLast = pendingLogs.current[pendingLogs.current.length - 1];
        if (pendLast && pendLast.type === "scroll") {
          pendLast.count += 1;
          pendLast.detail = detail;
          pendLast.time = time;
        } else if (
          logs.length > 0 &&
          logs[0].type === "scroll" &&
          logs[0].time === time.slice(0, 4)
        ) {
          // fallback simple counter entry
          pendingLogs.current.push({
            id: ++logId.current,
            type,
            time,
            detail: `${detail}`,
            count: 1,
          });
        } else {
          pendingLogs.current.push({ id: ++logId.current, type, time, detail, count: 1 });
        }
      } else {
        pendingLogs.current.push({ id: ++logId.current, type, time, detail, count: 1 });
      }

      if (!flushTimer.current) {
        flushTimer.current = window.setTimeout(flushLogs, 140);
      }
    },
    [flushLogs, logs],
  );

  useEffect(() => {
    logPausedRef.current = logPaused;
  }, [logPaused]);

  useEffect(() => {
    if (!emblaApi) return;
    const onPointerDown = () => pushLog("pointerDown", "手指/鼠标按下轨道");
    const onPointerUp = () => pushLog("pointerUp", "松开指针 · 进入惯性判定");
    const onSelect = () => pushLog("select", `吸附点变更为 #${emblaApi.selectedScrollSnap()}`);
    const onSettle = () => pushLog("settle", "运动完全停止，引力落定");
    const onReInit = () => pushLog("reInit", "应用新参数并重新计算吸附点");
    const onScroll = () => pushLog("scroll", `progress = ${emblaApi.scrollProgress().toFixed(3)}`);

    emblaApi
      .on("pointerDown", onPointerDown)
      .on("pointerUp", onPointerUp)
      .on("select", onSelect)
      .on("settle", onSettle)
      .on("reInit", onReInit)
      .on("scroll", onScroll);

    return () => {
      emblaApi
        .off("pointerDown", onPointerDown)
        .off("pointerUp", onPointerUp)
        .off("select", onSelect)
        .off("settle", onSettle)
        .off("reInit", onReInit)
        .off("scroll", onScroll);
      if (flushTimer.current) window.clearTimeout(flushTimer.current);
    };
  }, [emblaApi, pushLog]);

  function update<K extends keyof LabConfig>(key: K, value: LabConfig[K]) {
    setActivePreset("");
    setConfig((prev) => ({ ...prev, [key]: value }));
  }

  const optionsObjectCode = `{
  align: '${config.align}',
  axis: '${config.axis}',
  loop: ${config.loop},
  dragFree: ${config.dragFree},
  skipSnaps: ${config.skipSnaps},
  slidesToScroll: ${config.slidesToScroll},
  duration: ${config.duration},
  containScroll: ${typeof config.containScroll === "boolean" ? config.containScroll : `'${config.containScroll}'`}
}`;

  const code =
    codeLang === "js"
      ? `import EmblaCarousel from 'embla-carousel'\n\nconst options = ${optionsObjectCode}\n\nconst emblaApi = EmblaCarousel(viewportNode, options)\nemblaApi.on('settle', (emblaApi) => {\n  console.log('当前吸附点:', emblaApi.selectedScrollSnap())\n})`
      : `import useEmblaCarousel from 'embla-carousel-react'\n\nexport function Gallery() {\n  const [emblaRef, emblaApi] = useEmblaCarousel(${optionsObjectCode})\n\n  return (\n    <div className="embla" ref={emblaRef}>\n      <div className="embla__container">\n        {/* 你的幻灯片 */}\n      </div>\n    </div>\n  )\n}`;

  return (
    <section className="section section--lab" id="lab">
      <div className="wrap">
        <div className="section-head">
          <div className="section-head__meta">
            <span className="mono section-index">01</span>
            <span className="mono section-eyebrow">LIVE PARAMETERS LAB</span>
          </div>
          <div className="section-head__grid">
            <h2 className="section-title">
              转动旋钮，<span className="grad-text">亲手感受参数</span>
            </h2>
            <p className="section-lede">
              这里不是静态截图——每一张卡片都由真实的 Embla 实例驱动。拨动下方任意参数会立即触发{" "}
              <code>reInit()</code>，在右侧实时终端中观察事件触发的先后顺序。
            </p>
          </div>
        </div>

        <div className="lab-layout">
          <div className="lab-preview-col">
            <div className={`lab-frame ${config.axis === "y" ? "is-vertical" : ""}`}>
              <div className="lab-frame__topbar">
                <div className="lab-frame__traffic" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </div>
                <span className="mono">
                  embla-preview.ts · {config.axis === "x" ? "水平轴 X" : "垂直轴 Y"}
                </span>
                <div className="lab-frame__status">
                  <span>
                    SNAP <b>{selectedIndex + 1}</b>/{scrollSnaps.length}
                  </span>
                </div>
              </div>

              <div
                className={`lab-viewport embla ${config.axis === "y" ? "lab-viewport--y" : ""}`}
                ref={emblaRef}
              >
                <div className="lab-container embla__container">
                  {SLIDE_TAGS.map((tag, i) => {
                    const hue = CARD_HUES[i % CARD_HUES.length];
                    return (
                      <div
                        key={tag}
                        className="lab-slide embla__slide"
                        style={
                          {
                            "--card-bg1": hue.bg1,
                            "--card-bg2": hue.bg2,
                            "--card-accent": hue.accent,
                          } as React.CSSProperties
                        }
                      >
                        <div className="lab-card">
                          <div className="lab-card__top">
                            <span className="mono">{hue.label}</span>
                            <span className="lab-card__index mono">
                              #{String(i).padStart(2, "0")}
                            </span>
                          </div>
                          <div className="lab-card__num">{String(i + 1).padStart(2, "0")}</div>
                          <div className="lab-card__foot">
                            <strong>{tag}</strong>
                            <span>拖动试试</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="lab-frame__controls">
                <div className="lab-frame__nav">
                  <button type="button" disabled={prevBtnDisabled} onClick={onPrevButtonClick}>
                    上一组
                  </button>
                  <button type="button" disabled={nextBtnDisabled} onClick={onNextButtonClick}>
                    下一组
                  </button>
                </div>
                <div className="mini-dots">
                  {scrollSnaps.slice(0, 14).map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      className={i === selectedIndex ? "is-on" : ""}
                      onClick={() => onDotButtonClick(i)}
                      aria-label={`滚动到吸附点 ${i + 1}`}
                    />
                  ))}
                </div>
                <span className="mono lab-frame__hint">可直接在画面上拖拽</span>
              </div>
            </div>

            <div className="code-generator">
              <div className="code-generator__head">
                <span className="mono">生成配置代码</span>
                <div className="seg-pills seg-pills--sm">
                  <button
                    type="button"
                    className={codeLang === "js" ? "is-on" : ""}
                    onClick={() => setCodeLang("js")}
                  >
                    Vanilla JS
                  </button>
                  <button
                    type="button"
                    className={codeLang === "react" ? "is-on" : ""}
                    onClick={() => setCodeLang("react")}
                  >
                    React
                  </button>
                </div>
              </div>
              <CodeBlock
                code={code}
                label={codeLang === "js" ? "main.js" : "Gallery.jsx"}
                compact
              />
            </div>
          </div>

          <aside className="lab-panel" aria-label="参数控制台">
            <div className="lab-panel__block">
              <div className="lab-panel__label mono">QUICK PRESETS</div>
              <div className="preset-chips">
                {PRESETS.map((p) => (
                  <button
                    key={p.name}
                    type="button"
                    className={`preset-chip ${activePreset === p.name ? "is-on" : ""}`}
                    onClick={() => {
                      setConfig({ ...DEFAULT_CONFIG, ...p.value });
                      setActivePreset(p.name);
                    }}
                  >
                    <strong>{p.name}</strong>
                    <span>{p.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="lab-panel__block">
              <div className="control-row">
                <div className="control-row__head">
                  <label>
                    align <small>对齐方式</small>
                  </label>
                  <span className="control-val">{config.align}</span>
                </div>
                <div className="seg-3">
                  {(["start", "center", "end"] as const).map((v) => (
                    <button
                      key={v}
                      type="button"
                      className={config.align === v ? "is-on" : ""}
                      onClick={() => update("align", v)}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>

              <div className="control-row">
                <div className="control-row__head">
                  <label>
                    axis <small>滚动轴</small>
                  </label>
                  <span className="control-val">{config.axis}</span>
                </div>
                <div className="seg-2">
                  <button
                    type="button"
                    className={config.axis === "x" ? "is-on" : ""}
                    onClick={() => update("axis", "x")}
                  >
                    x · 水平
                  </button>
                  <button
                    type="button"
                    className={config.axis === "y" ? "is-on" : ""}
                    onClick={() => update("axis", "y")}
                  >
                    y · 垂直
                  </button>
                </div>
              </div>

              <div className="control-row">
                <div className="control-row__head">
                  <label htmlFor="lab-duration">
                    duration <small>API 滚动时长系数</small>
                  </label>
                  <span className="control-val">{config.duration}</span>
                </div>
                <input
                  id="lab-duration"
                  type="range"
                  min={10}
                  max={60}
                  step={1}
                  value={config.duration}
                  style={
                    { "--p": `${((config.duration - 10) / 50) * 100}%` } as React.CSSProperties
                  }
                  onChange={(e) => update("duration", Number(e.target.value))}
                  className="range-input"
                />
              </div>

              <div className="control-row">
                <div className="control-row__head">
                  <label>
                    slidesToScroll <small>每次滚动分组数</small>
                  </label>
                  <span className="control-val">{config.slidesToScroll}</span>
                </div>
                <div className="seg-3">
                  {[1, 2, 3].map((n) => (
                    <button
                      key={n}
                      type="button"
                      className={config.slidesToScroll === n ? "is-on" : ""}
                      onClick={() => update("slidesToScroll", n)}
                    >
                      {n} 张
                    </button>
                  ))}
                </div>
              </div>

              <div className="toggle-grid">
                {(
                  [
                    ["loop", "loop", "无限循环"],
                    ["dragFree", "dragFree", "自由惯性"],
                    ["skipSnaps", "skipSnaps", "跨点跳滑"],
                  ] as const
                ).map(([key, name, cn]) => (
                  <label key={key} className="toggle-card">
                    <input
                      type="checkbox"
                      checked={config[key]}
                      onChange={(e) => update(key, e.target.checked)}
                    />
                    <span className="toggle-card__box" aria-hidden="true" />
                    <span className="toggle-card__text">
                      <strong>{name}</strong>
                      <small>{cn}</small>
                    </span>
                  </label>
                ))}
              </div>

              <div className="control-row">
                <div className="control-row__head">
                  <label>
                    containScroll <small>首尾空白修剪</small>
                  </label>
                </div>
                <div className="seg-3">
                  {(["trimSnaps", "keepSnaps", false] as const).map((v) => (
                    <button
                      key={String(v)}
                      type="button"
                      className={config.containScroll === v ? "is-on" : ""}
                      onClick={() => update("containScroll", v)}
                    >
                      {v === false ? "关闭" : v}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                className="reset-btn"
                onClick={() => {
                  setConfig(DEFAULT_CONFIG);
                  setActivePreset("经典吸附");
                }}
              >
                重置为官方默认值
              </button>
            </div>
          </aside>
        </div>

        <div className="event-monitor">
          <div className="event-monitor__head">
            <div className="event-monitor__title">
              <span className="live-indicator" aria-hidden="true" />
              <strong>实时事件流</strong>
              <span className="mono">emblaApi.on(...)</span>
            </div>
            <div className="event-monitor__actions">
              <button
                type="button"
                onClick={() => setLogPaused((v) => !v)}
                className={logPaused ? "is-on" : ""}
              >
                {logPaused ? "继续监听" : "暂停监听"}
              </button>
              <button type="button" onClick={() => setLogs([])}>
                清空
              </button>
            </div>
          </div>
          <div className="event-monitor__body" role="log" aria-live="off">
            {logs.length === 0 ? (
              <p className="event-empty">
                暂无事件记录 —— 回到上方拖动卡片，或点击「下一组」，这里会实时打印 pointerDown →
                scroll → select → settle 的完整触发链。
              </p>
            ) : (
              logs.map((log) => (
                <div key={log.id} className={`event-line event-line--${log.type}`}>
                  <span className="event-line__time mono">{log.time}</span>
                  <span className="event-line__name mono">{log.type}</span>
                  <span className="event-line__detail">{log.detail}</span>
                  {log.count > 1 && <span className="event-line__count mono">×{log.count}</span>}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
