import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import type { EmblaCarouselType } from "embla-carousel";
import { gallerySlides } from "../data/gallery";
import { asset, useDotButton, usePrevNextButtons } from "../lib/carouselHooks";

const TWEEN_FACTOR_BASE = 0.2;

const FRAMEWORKS = [
  { id: "vanilla", label: "Vanilla JS", pkg: "embla-carousel" },
  { id: "react", label: "React", pkg: "embla-carousel-react" },
  { id: "vue", label: "Vue", pkg: "embla-carousel-vue" },
  { id: "svelte", label: "Svelte", pkg: "embla-carousel-svelte" },
  { id: "solid", label: "Solid", pkg: "embla-carousel-solid" },
];

const ARROW_PREV =
  "M355.66 11.354c13.793-13.805 36.208-13.805 50.001 0 13.785 13.804 13.785 36.238 0 50.034L201.22 266l204.442 204.61c13.785 13.805 13.785 36.239 0 50.044-13.793 13.796-36.208 13.796-50.002 0a5994246.277 5994246.277 0 0 0-229.332-229.454 35.065 35.065 0 0 1-10.326-25.126c0-9.2 3.393-18.26 10.326-25.2C172.192 194.973 332.731 34.31 355.66 11.354Z";
const ARROW_NEXT =
  "M176.34 520.646c-13.793 13.805-36.208 13.805-50.001 0-13.785-13.804-13.785-36.238 0-50.034L330.78 266 126.34 61.391c-13.785-13.805-13.785-36.239 0-50.044 13.793-13.796 36.208-13.796 50.002 0 22.928 22.947 206.395 206.507 229.332 229.454a35.065 35.065 0 0 1 10.326 25.126c0 9.2-3.393 18.26-10.326 25.2-45.865 45.901-206.404 206.564-229.332 229.52Z";

export function HeroStage() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
    duration: 34,
    skipSnaps: false,
  });
  const tweenNodes = useRef<(HTMLElement | null)[]>([]);
  const tweenFactor = useRef(2);
  const [activeIdx, setActiveIdx] = useState(0);
  const [framework, setFramework] = useState("react");
  const [copied, setCopied] = useState(false);
  const [hintIndex, setHintIndex] = useState(0);

  const progressValRef = useRef<HTMLSpanElement | null>(null);
  const velValRef = useRef<HTMLSpanElement | null>(null);
  const barFillRef = useRef<HTMLDivElement | null>(null);
  const waveRef = useRef<SVGPolylineElement | null>(null);
  const waveFillRef = useRef<SVGPolygonElement | null>(null);
  const statusRef = useRef<HTMLSpanElement | null>(null);
  const statusDotRef = useRef<HTMLSpanElement | null>(null);

  const { prevBtnDisabled, nextBtnDisabled, onPrevButtonClick, onNextButtonClick } =
    usePrevNextButtons(emblaApi);
  const { selectedIndex, scrollSnaps, onDotButtonClick } = useDotButton(emblaApi);

  const tweenParallax = useCallback((embla: EmblaCarouselType, eventName?: string) => {
    const engine = embla.internalEngine() as unknown as {
      slideRegistry: number[][];
      options: { loop?: boolean };
      slideLooper: { loopPoints: { target: () => number; index: number }[] };
    };
    const scrollProgress = embla.scrollProgress();
    const slidesInView = embla.slidesInView();
    const isScrollEvent = eventName === "scroll";

    embla.scrollSnapList().forEach((scrollSnap, snapIndex) => {
      let diffToTarget = scrollSnap - scrollProgress;
      const slidesInSnap = engine.slideRegistry[snapIndex] ?? [];
      slidesInSnap.forEach((slideIndex: number) => {
        if (isScrollEvent && !slidesInView.includes(slideIndex)) return;
        if (engine.options.loop) {
          engine.slideLooper.loopPoints.forEach((loopItem) => {
            const target = loopItem.target();
            if (slideIndex === loopItem.index && target !== 0) {
              const sign = Math.sign(target);
              if (sign === -1) diffToTarget = scrollSnap - (1 + scrollProgress);
              if (sign === 1) diffToTarget = scrollSnap + (1 - scrollProgress);
            }
          });
        }
        const translate = diffToTarget * (-1 * tweenFactor.current) * 100;
        const node = tweenNodes.current[slideIndex];
        if (node) node.style.transform = `translate3d(${translate.toFixed(2)}%, 0, 0)`;
      });
    });
  }, []);

  // Parallax lifecycle
  useEffect(() => {
    if (!emblaApi) return;
    const setNodes = () => {
      tweenNodes.current = emblaApi
        .slideNodes()
        .map((s) => s.querySelector<HTMLElement>(".hero-slide__layer"));
    };
    const setFactor = () => {
      tweenFactor.current = TWEEN_FACTOR_BASE * emblaApi.scrollSnapList().length;
    };
    const onReInit = () => {
      setNodes();
      setFactor();
      tweenParallax(emblaApi);
    };
    const onScroll = () => tweenParallax(emblaApi, "scroll");
    setNodes();
    setFactor();
    tweenParallax(emblaApi);

    const onFocus = () => tweenParallax(emblaApi, "slideFocus");

    emblaApi.on("reInit", onReInit).on("scroll", onScroll).on("slideFocus", onFocus);

    return () => {
      emblaApi.off("reInit", onReInit).off("scroll", onScroll).off("slideFocus", onFocus);
    };
  }, [emblaApi, tweenParallax]);

  // Selected index & background tint
  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setActiveIdx(emblaApi.selectedScrollSnap() % gallerySlides.length);
    onSelect();
    emblaApi.on("select", onSelect).on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect).off("reInit", onSelect);
    };
  }, [emblaApi]);

  // Telemetry & Inertia Oscilloscope (DOM refs updated in rAF for 60fps)
  useEffect(() => {
    if (!emblaApi) return;
    let raf = 0;
    let prevProgress = emblaApi.scrollProgress();
    let prevT = performance.now();
    let smoothVel = 0;
    const samples = Array.from({ length: 140 }, (_, i) => {
      const t = i * 0.055;
      return Math.sin(t * 2.4) * Math.exp(-t * 0.16) * 480 * (i < 4 ? i / 4 : 1);
    });
    let isDragging = false;

    const setStatus = (label: string, mode: string) => {
      if (statusRef.current) statusRef.current.textContent = label;
      if (statusDotRef.current) statusDotRef.current.dataset.mode = mode;
    };

    const onPointerDown = () => {
      isDragging = true;
      setStatus("DRAGGING", "drag");
    };
    const onPointerUp = () => {
      isDragging = false;
    };
    const onSettle = () => {
      setStatus("SETTLED", "settle");
    };
    const onScroll = () => {
      if (!isDragging) setStatus("INERTIA", "scroll");
    };

    emblaApi
      .on("pointerDown", onPointerDown)
      .on("pointerUp", onPointerUp)
      .on("settle", onSettle)
      .on("scroll", onScroll);

    const tick = (now: number) => {
      const dt = Math.max(8, now - prevT);
      prevT = now;
      const p = emblaApi.scrollProgress();
      const instVel = ((p - prevProgress) / dt) * 1000 * 1100; // mapped px/s
      prevProgress = p;
      smoothVel = smoothVel * 0.82 + instVel * 0.18;
      if (Math.abs(smoothVel) < 0.4) smoothVel = 0;

      samples.push(smoothVel);
      samples.shift();

      if (progressValRef.current) progressValRef.current.textContent = p.toFixed(3);
      if (velValRef.current)
        velValRef.current.textContent = Math.round(Math.abs(smoothVel)).toString();
      if (barFillRef.current) {
        const pct = Math.max(0, Math.min(1, p)) * 100;
        barFillRef.current.style.width = `${pct.toFixed(2)}%`;
      }
      if (waveRef.current) {
        const maxV = 900;
        const step = 520 / (samples.length - 1);
        const coords = samples.map((v, i) => {
          const x = (i * step).toFixed(1);
          const y = Math.max(5, Math.min(47, 26 - (v / maxV) * 21));
          return `${x},${y.toFixed(1)}`;
        });
        waveRef.current.setAttribute("points", coords.join(" "));
        if (waveFillRef.current) {
          waveFillRef.current.setAttribute("points", `0,52 ${coords.join(" ")} 520,52`);
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      emblaApi
        .off("pointerDown", onPointerDown)
        .off("pointerUp", onPointerUp)
        .off("settle", onSettle)
        .off("scroll", onScroll);
    };
  }, [emblaApi]);

  // Cycling gesture hint
  useEffect(() => {
    const id = window.setInterval(() => setHintIndex((i) => (i + 1) % 3), 3800);
    return () => window.clearInterval(id);
  }, []);

  const currentFw = FRAMEWORKS.find((f) => f.id === framework) ?? FRAMEWORKS[1];
  const installCmd = `pnpm add ${currentFw.pkg}`;

  async function copyInstall() {
    try {
      await navigator.clipboard.writeText(installCmd);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = installCmd;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  const accent = gallerySlides[activeIdx]?.tone ?? "#8ab4f8";
  const hints = [
    "按住画面左右拖拽，感受松手后的引力惯性",
    "观察下方示波器：速度随阻尼衰减归零",
    "点击圆点或两侧箭头，体验精确吸附",
  ];

  return (
    <section className="hero" id="top" style={{ "--slide-accent": accent } as React.CSSProperties}>
      <div className="hero__aurora" aria-hidden="true" />

      <div className="wrap hero__head">
        <div className="hero__eyebrow-row">
          <span className="eyebrow-pill">
            <i className="pulse-dot" aria-hidden="true" />
            EMBLA CAROUSEL · 中文交互指南
          </span>
          <div className="hero__badges">
            <span className="badge-mono">稳定版 8.6.0</span>
            <span className="badge-mono badge-mono--dim">MIT 开源 · 零运行时依赖</span>
          </div>
        </div>

        <div className="hero__intro">
          <div className="hero__title-col">
            <h1 className="hero__title">
              让每一次滑动，
              <br />
              都有<span className="grad-text">惯性的灵魂</span>。
            </h1>
            <p className="hero__latin">Fluid motion, engineered with precision.</p>
          </div>

          <div className="hero__pitch">
            <p className="hero__lede">
              Embla 是一个轻量、无依赖的现代轮播内核。它不替你写好死的皮肤， 而是把
              <strong>手势追踪、引力吸附与物理插值</strong>做到极致——剩下的视觉与交互，全部交给你。
            </p>
            <div className="fw-switch" role="group" aria-label="选择安装框架">
              {FRAMEWORKS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  className={framework === f.id ? "is-active" : ""}
                  onClick={() => setFramework(f.id)}
                  aria-pressed={framework === f.id}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <div className="install-pill">
              <span className="install-pill__prompt">$</span>
              <code>{installCmd}</code>
              <button type="button" onClick={copyInstall} className={copied ? "is-copied" : ""}>
                {copied ? "已复制" : "复制"}
              </button>
            </div>

            <div className="hero-quick-links">
              <a href="#lab" className="hero-quick-link">
                进入参数实验室
              </a>
              <a href="#motion" className="hero-quick-link">
                直接体验动效编舞
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-stage">
        <div className="hero-stage__viewport embla" ref={emblaRef}>
          <div className="hero-stage__container embla__container">
            {gallerySlides.map((item, index) => (
              <div
                className={`hero-slide embla__slide ${index === selectedIndex ? "is-current" : ""}`}
                key={item.src}
              >
                <figure className="hero-slide__frame">
                  <div className="hero-slide__parallax">
                    <div className="hero-slide__layer">
                      <img
                        src={asset(item.src)}
                        alt={`${item.title} — ${item.en}`}
                        width={1600}
                        height={1000}
                        draggable={false}
                        loading={index < 3 ? "eager" : "lazy"}
                      />
                    </div>
                  </div>
                  <div className="hero-slide__shade" aria-hidden="true" />
                  <figcaption className="hero-slide__caption">
                    <div className="hero-slide__meta">
                      <span className="mono">{String(index + 1).padStart(2, "0")}</span>
                      <span className="hero-slide__tag">{item.tag}</span>
                    </div>
                    <div className="hero-slide__titles">
                      <h2>{item.title}</h2>
                      <span className="hero-slide__en">{item.en}</span>
                    </div>
                  </figcaption>
                </figure>
              </div>
            ))}
          </div>
        </div>

        <div className="wrap hero-console-wrap">
          <div className="hero-console">
            <div className="hero-console__left">
              <div className="round-nav-btns">
                <button
                  type="button"
                  className="round-btn"
                  disabled={prevBtnDisabled}
                  onClick={onPrevButtonClick}
                  aria-label="上一张幻灯片"
                >
                  <svg viewBox="0 0 532 532" width="18" height="18" aria-hidden="true">
                    <path fill="currentColor" d={ARROW_PREV} />
                  </svg>
                </button>
                <button
                  type="button"
                  className="round-btn"
                  disabled={nextBtnDisabled}
                  onClick={onNextButtonClick}
                  aria-label="下一张幻灯片"
                >
                  <svg viewBox="0 0 532 532" width="18" height="18" aria-hidden="true">
                    <path fill="currentColor" d={ARROW_NEXT} />
                  </svg>
                </button>
              </div>

              <div className="hero-dots" role="tablist" aria-label="幻灯片分页">
                {scrollSnaps.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    role="tab"
                    aria-selected={index === selectedIndex}
                    aria-label={`跳转到第 ${index + 1} 张`}
                    className={`hero-dot ${index === selectedIndex ? "is-selected" : ""}`}
                    onClick={() => onDotButtonClick(index)}
                  />
                ))}
              </div>
            </div>

            <div className="hero-oscilloscope" aria-hidden="true">
              <div className="hero-oscilloscope__top">
                <span>VELOCITY OSCILLOSCOPE</span>
                <span className="hero-oscilloscope__state">
                  <i ref={statusDotRef} data-mode="settle" />
                  <b ref={statusRef}>SETTLED</b>
                </span>
              </div>
              <div className="hero-oscilloscope__plot">
                <span className="osc-tick osc-tick--top" aria-hidden="true">
                  +v
                </span>
                <span className="osc-tick osc-tick--bottom" aria-hidden="true">
                  -v
                </span>
                <svg viewBox="0 0 520 52" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="osc-stroke-grad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0" stopColor="#8ab4f8" stopOpacity="0.35" />
                      <stop offset="0.5" stopColor="#8ab4f8" />
                      <stop offset="1" stopColor="#c1a8e2" />
                    </linearGradient>
                    <linearGradient id="osc-area-grad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#8ab4f8" stopOpacity="0.28" />
                      <stop offset="1" stopColor="#c1a8e2" stopOpacity="0.02" />
                    </linearGradient>
                  </defs>
                  <line x1="0" y1="26" x2="520" y2="26" className="osc-baseline" />
                  <polygon
                    ref={waveFillRef}
                    className="osc-area"
                    fill="url(#osc-area-grad)"
                    points=""
                  />
                  <polyline
                    ref={waveRef}
                    className="osc-wave"
                    stroke="url(#osc-stroke-grad)"
                    fill="none"
                    points=""
                  />
                </svg>
              </div>
            </div>

            <div className="hero-telemetry" aria-label="实时轮播状态读数">
              <div className="tele-cell">
                <span>PROGRESS</span>
                <strong ref={progressValRef}>0.000</strong>
              </div>
              <div className="tele-cell">
                <span>INDEX</span>
                <strong>{String(activeIdx + 1).padStart(2, "0")}/10</strong>
              </div>
              <div className="tele-cell">
                <span>SPEED px/s</span>
                <strong ref={velValRef}>0</strong>
              </div>
            </div>
          </div>

          <div className="hero-track-meta">
            <div className="hero-progress-bar" aria-hidden="true">
              <div ref={barFillRef} className="hero-progress-bar__fill" />
            </div>
            <p className="hero-hint">
              <span className="hero-hint__dot" aria-hidden="true" />
              {hints[hintIndex]}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
