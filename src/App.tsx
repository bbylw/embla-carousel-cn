import { useEffect, useState } from "react";
import { Header } from "./components/Header";
import { HeroStage } from "./components/HeroStage";
import { Playground } from "./components/Playground";
import { MotionLab } from "./components/MotionLab";
import { PluginGallery } from "./components/PluginGallery";
import { ApiExplorer } from "./components/ApiExplorer";
import { QuickStart } from "./components/QuickStart";
import { Footer } from "./components/Footer";

type Theme = "dark" | "light";

function getInitialTheme(): Theme {
  try {
    const saved = window.localStorage.getItem("embla-theme");
    if (saved === "dark" || saved === "light") return saved;
  } catch {
    // ignore storage errors
  }
  return "dark";
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem("embla-theme", theme);
    } catch {
      // ignore
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#08090d" : "#f7f8fb");
  }, [theme]);

  return (
    <>
      <a className="skip-link" href="#lab">
        跳到交互内容
      </a>
      <Header
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
      />
      <main>
        <HeroStage />

        <section className="tenets" aria-label="核心设计原则">
          <div className="wrap tenets__grid">
            <div className="tenet">
              <span className="tenet__num">0</span>
              <div className="tenet__body">
                <strong>运行时依赖</strong>
                <p>核心包不依赖任何第三方库，纯净小巧，按需引入即可。</p>
              </div>
            </div>
            <div className="tenet">
              <span className="tenet__num">
                5<span className="tenet__plus">+</span>
              </span>
              <div className="tenet__body">
                <strong>官方框架绑定</strong>
                <p>Vanilla JS/TS、React、Vue、Svelte、Solid 统一物理手感。</p>
              </div>
            </div>
            <div className="tenet">
              <span className="tenet__num">X/Y</span>
              <div className="tenet__body">
                <strong>双轴与多向支持</strong>
                <p>水平或垂直滚动、RTL 布局、任意断点独立配置。</p>
              </div>
            </div>
          </div>
        </section>

        <Playground />
        <MotionLab />
        <PluginGallery />
        <ApiExplorer />
        <QuickStart />
      </main>
      <Footer />
    </>
  );
}
