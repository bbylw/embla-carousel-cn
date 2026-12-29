import { useEffect, useRef, useState } from "react";
import { Logo } from "./Logo";

const NAV_ITEMS = [
  { id: "lab", label: "参数实验室" },
  { id: "motion", label: "动效编舞" },
  { id: "plugins", label: "插件生态" },
  { id: "api", label: "API 字典" },
  { id: "start", label: "快速开始" },
];

interface HeaderProps {
  theme: "dark" | "light";
  onToggleTheme: () => void;
}

export function Header({ theme, onToggleTheme }: HeaderProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (progressRef.current) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
        progressRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }
      const y = window.scrollY + 140;
      let current: string | null = null;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= y) current = item.id;
      }
      setActiveId(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const onPointer = (e: PointerEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest(".masthead")) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [menuOpen]);

  return (
    <header className={`masthead ${scrolled ? "is-scrolled" : ""}`}>
      <div className="masthead__inner wrap">
        <a href="#top" className="masthead__brand" aria-label="Embla Carousel 回到顶部">
          <Logo />
        </a>

        <nav className="masthead__nav" aria-label="主导航">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={activeId === item.id ? "is-active" : ""}
              aria-current={activeId === item.id ? "location" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="masthead__actions">
          <span className="ver-chip" title="当前运行稳定版 8.6.0">
            v8.6.0
          </span>
          <a
            className="gh-link"
            href="https://github.com/davidjerleke/embla-carousel"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <button
            type="button"
            className="theme-btn"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "切换为浅色主题" : "切换为深色主题"}
            title={theme === "dark" ? "切换浅色" : "切换深色"}
          >
            {theme === "dark" ? (
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="4.2" />
                <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5 5l1.4 1.4M17.6 17.6L19 19M19 5l-1.4 1.4M6.4 17.6L5 19" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M20.2 14.2A8.4 8.4 0 0 1 9.8 3.8a8.4 8.4 0 1 0 10.4 10.4Z" />
              </svg>
            )}
          </button>
          <button
            type="button"
            className={`menu-btn ${menuOpen ? "is-open" : ""}`}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "关闭导航菜单" : "打开导航菜单"}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <div className="masthead__progress" ref={progressRef} aria-hidden="true" />

      {menuOpen && (
        <div className="mobile-nav" id="mobile-nav">
          {NAV_ITEMS.map((item, idx) => (
            <a key={item.id} href={`#${item.id}`} onClick={() => setMenuOpen(false)}>
              <span className="mono">0{idx + 1}</span>
              {item.label}
            </a>
          ))}
          <a
            href="https://github.com/davidjerleke/embla-carousel"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="mono">↗</span>
            GitHub 仓库源码
          </a>
        </div>
      )}
    </header>
  );
}
