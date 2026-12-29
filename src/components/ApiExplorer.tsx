import { useEffect, useMemo, useRef, useState } from "react";
import { eventsData, methodsData, migrationRows, optionsData } from "../data/apiData";
import { CodeBlock } from "./CodeBlock";

type ApiTab = "options" | "events" | "methods";

export function ApiExplorer() {
  const [tab, setTab] = useState<ApiTab>("options");
  const [query, setQuery] = useState("");
  const [selectedName, setSelectedName] = useState<string>(optionsData[0].name);
  const searchRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const inField =
        target &&
        (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable);
      if (
        ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") ||
        (e.key === "/" && !inField)
      ) {
        e.preventDefault();
        searchRef.current?.focus();
        searchRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const source = tab === "options" ? optionsData : tab === "events" ? eventsData : methodsData;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return source;
    return source.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q) ||
        (item.detail ?? "").toLowerCase().includes(q),
    );
  }, [query, source]);

  const current = filtered.find((i) => i.name === selectedName) ?? filtered[0];

  useEffect(() => {
    if (filtered.length > 0 && !filtered.some((i) => i.name === selectedName)) {
      setSelectedName(filtered[0].name);
    }
  }, [filtered, selectedName]);

  const currentIdx = current ? filtered.findIndex((i) => i.name === current.name) : -1;

  return (
    <section className="section section--api" id="api">
      <div className="wrap">
        <div className="section-head">
          <div className="section-head__meta">
            <span className="mono section-index">04</span>
            <span className="mono section-eyebrow">API REFERENCE</span>
          </div>
          <div className="section-head__grid">
            <h2 className="section-title">
              查阅如翻阅词典，<span className="grad-text">简明而完整</span>
            </h2>
            <p className="section-lede">
              收录 v8 全部 20 个配置项、12 个生命周期与交互事件、21
              个实例方法，按官方文档完整译注。输入关键词即刻过滤。
            </p>
          </div>
        </div>

        <div className="api-shell">
          <div className="api-toolbar">
            <div className="api-tabs" role="tablist" aria-label="API 类型">
              {(
                [
                  ["options", "Options 选项", optionsData.length],
                  ["events", "Events 事件", eventsData.length],
                  ["methods", "Methods 方法", methodsData.length],
                ] as [ApiTab, string, number][]
              ).map(([id, label, n]) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={tab === id}
                  className={tab === id ? "is-active" : ""}
                  onClick={() => {
                    setTab(id);
                    setQuery("");
                    setSelectedName(
                      id === "options"
                        ? optionsData[0].name
                        : id === "events"
                          ? eventsData[0].name
                          : methodsData[0].name,
                    );
                  }}
                >
                  {label}
                  <span className="api-tab-count mono">{n}</span>
                </button>
              ))}
            </div>

            <div className="api-search">
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input
                ref={searchRef}
                type="search"
                placeholder="搜索名称、类型或中文说明…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="搜索 API"
              />
              {query && (
                <button
                  type="button"
                  className="api-search__clear"
                  onClick={() => setQuery("")}
                  aria-label="清空搜索"
                >
                  ×
                </button>
              )}
              {!query && (
                <kbd className="api-kbd mono" aria-hidden="true">
                  Ctrl K
                </kbd>
              )}
            </div>
          </div>

          <div className="api-browser">
            <div className="api-list-col">
              <div className="api-list-meta mono">
                显示 {filtered.length} / {source.length} 项{query ? ` · 匹配「${query}」` : ""}
              </div>
              <div className="api-list" role="listbox" aria-label="API 条目列表">
                {filtered.length === 0 ? (
                  <p className="api-no-result">没有匹配「{query}」的条目</p>
                ) : (
                  filtered.map((item, idx) => (
                    <button
                      key={item.name}
                      type="button"
                      role="option"
                      aria-selected={current?.name === item.name}
                      className={`api-item ${current?.name === item.name ? "is-active" : ""}`}
                      onClick={() => setSelectedName(item.name)}
                    >
                      <span className="api-item__idx mono">{String(idx + 1).padStart(2, "0")}</span>
                      <span className="api-item__body">
                        <strong className="mono">{item.name}</strong>
                        <small>{item.summary}</small>
                      </span>
                    </button>
                  ))
                )}
              </div>
            </div>

            <div className="api-detail">
              {current ? (
                <>
                  <div className="api-detail__top">
                    <span className="api-detail__kind mono">
                      {tab === "options" ? "OPTION" : tab === "events" ? "EVENT" : "METHOD"}
                    </span>
                    {current.defaultValue !== undefined && (
                      <span className="api-default mono">默认：{current.defaultValue}</span>
                    )}
                  </div>
                  <h3 className="api-detail__name mono">{current.name}</h3>
                  <div className="api-type-row">
                    <span>类型签名</span>
                    <code className="mono">{current.type}</code>
                  </div>
                  <p className="api-detail__summary">{current.summary}</p>
                  {current.detail && <p className="api-detail__note">{current.detail}</p>}

                  <CodeBlock code={current.code} label={`使用示例 · ${current.name}`} compact />

                  <div className="api-detail__pager">
                    <button
                      type="button"
                      disabled={currentIdx <= 0}
                      onClick={() => setSelectedName(filtered[currentIdx - 1].name)}
                    >
                      上一条
                    </button>
                    <span className="mono">
                      {String(currentIdx + 1).padStart(2, "0")} /{" "}
                      {String(filtered.length).padStart(2, "0")}
                    </span>
                    <button
                      type="button"
                      disabled={currentIdx < 0 || currentIdx >= filtered.length - 1}
                      onClick={() => setSelectedName(filtered[currentIdx + 1].name)}
                    >
                      下一条
                    </button>
                  </div>
                </>
              ) : (
                <div className="api-detail__empty">
                  <p>未找到匹配结果，试试更换关键词或清空搜索框。</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="v9-panel">
          <div className="v9-panel__glow" aria-hidden="true" />
          <div className="v9-panel__head">
            <div>
              <span className="v9-rc-badge mono">PRE-RELEASE · 9.0.0-rc04</span>
              <h3>前瞻 v9：更语义化的选项与原生无障碍</h3>
            </div>
            <div className="v9-install">
              <code>pnpm add embla-carousel@next</code>
              <span>体验预发布版</span>
            </div>
          </div>

          <div className="v9-grid">
            <div className="v9-migration">
              <div className="v9-subhead mono">V8 → V9 配置项更名对照</div>
              {migrationRows.map((r) => (
                <div className="migration-line" key={r.to}>
                  <div className="migration-names">
                    <span className="mono migration-from">{r.from}</span>
                    <span className="migration-sep" aria-hidden="true">
                      →
                    </span>
                    <span className="mono migration-to">{r.to}</span>
                  </div>
                  <p>{r.note}</p>
                </div>
              ))}
            </div>

            <div className="v9-newcomers">
              <div className="v9-subhead mono">V9 专属官方插件</div>
              <div className="newcomer-card">
                <div className="newcomer-card__head">
                  <strong>Accessibility 无障碍插件</strong>
                  <span className="mono">embla-carousel-accessibility</span>
                </div>
                <p>
                  为视障辅助技术补全 ARIA 语义支持：自动设置轮播 <code>role="region"</code>、
                  <code>aria-roledescription="carousel"</code>{" "}
                  与每张幻灯片的播报标签，让屏幕阅读器用户也能理解当前位置。
                </p>
                <code className="newcomer-install mono">
                  pnpm add embla-carousel-accessibility@next
                </code>
              </div>

              <div className="newcomer-card">
                <div className="newcomer-card__head">
                  <strong>SSR 服务端渲染插件</strong>
                  <span className="mono">embla-carousel-ssr</span>
                </div>
                <p>
                  配合新增的 <code>ssr</code>{" "}
                  选项，在服务端没有浏览器窗口与布局测量的环境下预先声明幻灯片百分比宽度，让 SSR
                  首屏就能计算滚动吸附点，消除客户端水合抖动。
                </p>
                <code className="newcomer-install mono">pnpm add embla-carousel-ssr@next</code>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
