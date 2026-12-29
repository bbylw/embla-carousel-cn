import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import type { EmblaCarouselType, EmblaOptionsType, EmblaPluginType } from "embla-carousel";
import Fade from "embla-carousel-fade";
import AutoScroll from "embla-carousel-auto-scroll";
import { CodeBlock } from "./CodeBlock";
import { gallerySlides, thumbSlides } from "../data/gallery";
import { asset, useDotButton, usePrevNextButtons } from "../lib/carouselHooks";

const TWEEN_FACTOR_BASE = 0.2;
const SCALE_FACTOR_BASE = 0.52;
const numberWithinRange = (n: number, min: number, max: number) => Math.min(Math.max(n, min), max);

type MotionMode = "parallax" | "scale" | "fade" | "autoScroll";

interface EngineShape {
  slideRegistry: number[][];
  options: { loop?: boolean };
  slideLooper: { loopPoints: { target: () => number; index: number }[] };
}

function diffForSlide(
  engine: EngineShape,
  slideIndex: number,
  scrollSnap: number,
  scrollProgress: number,
): number {
  let diffToTarget = scrollSnap - scrollProgress;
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
  return diffToTarget;
}

export function MotionLab() {
  const [mode, setMode] = useState<MotionMode>("parallax");
  const [autoSpeed, setAutoSpeed] = useState(1.4);
  const [autoPlaying, setAutoPlaying] = useState(true);
  const speedRef = useRef(1.4);
  speedRef.current = autoSpeed;

  const options = useMemo<EmblaOptionsType>(
    () => ({
      loop: true,
      align: "center",
      duration: 30,
      slidesToScroll: 1,
    }),
    [],
  );

  const plugins = useMemo<EmblaPluginType[]>(() => {
    if (mode === "fade") return [Fade()];
    if (mode === "autoScroll")
      return [
        AutoScroll({ speed: speedRef.current, stopOnInteraction: false, stopOnMouseEnter: true }),
      ];
    return [];
  }, [mode]);

  const [emblaRef, emblaApi] = useEmblaCarousel(options, plugins);
  const tweenNodes = useRef<(HTMLElement | null)[]>([]);
  const tweenFactor = useRef(2);

  const { prevBtnDisabled, nextBtnDisabled, onPrevButtonClick, onNextButtonClick } =
    usePrevNextButtons(emblaApi);
  const { selectedIndex, scrollSnaps, onDotButtonClick } = useDotButton(emblaApi);

  // Sync speed changes for AutoScroll by rebuilding plugin instance cleanly
  const applySpeed = useCallback(
    (spd: number) => {
      setAutoSpeed(spd);
      speedRef.current = spd;
      if (emblaApi && mode === "autoScroll") {
        const curPlaying = emblaApi.plugins().autoScroll?.isPlaying() ?? true;
        emblaApi.reInit({ loop: true, align: "center", dragFree: true }, [
          AutoScroll({
            speed: spd,
            stopOnInteraction: false,
            stopOnMouseEnter: true,
            playOnInit: curPlaying,
          }),
        ]);
        setAutoPlaying(curPlaying);
      }
    },
    [emblaApi, mode],
  );

  // When switching to autoScroll, make it dragFree for seamless motion
  useEffect(() => {
    if (!emblaApi) return;
    if (mode === "autoScroll") {
      emblaApi.reInit({ loop: true, align: "center", dragFree: true, slidesToScroll: 1 }, [
        AutoScroll({ speed: speedRef.current, stopOnInteraction: false, stopOnMouseEnter: true }),
      ]);
      setAutoPlaying(true);
    } else {
      emblaApi.reInit(
        { loop: true, align: "center", duration: 30, dragFree: false, slidesToScroll: 1 },
        plugins,
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, emblaApi]);

  // Tween effect for parallax & scale
  useEffect(() => {
    if (!emblaApi || (mode !== "parallax" && mode !== "scale")) return;

    const setNodes = () => {
      const selector = mode === "parallax" ? ".motion-slide__layer" : ".motion-slide__scale-wrap";
      tweenNodes.current = emblaApi.slideNodes().map((n) => n.querySelector<HTMLElement>(selector));
    };
    const setFactor = () => {
      tweenFactor.current =
        (mode === "parallax" ? TWEEN_FACTOR_BASE : SCALE_FACTOR_BASE) *
        emblaApi.scrollSnapList().length;
    };

    const tween = (embla: EmblaCarouselType, eventName?: string) => {
      const engine = embla.internalEngine() as unknown as EngineShape;
      const scrollProgress = embla.scrollProgress();
      const slidesInView = embla.slidesInView();
      const isScrollEvent = eventName === "scroll";

      embla.scrollSnapList().forEach((scrollSnap, snapIndex) => {
        const slidesInSnap = engine.slideRegistry[snapIndex] ?? [];
        slidesInSnap.forEach((slideIndex: number) => {
          if (isScrollEvent && !slidesInView.includes(slideIndex)) return;
          const diff = diffForSlide(engine, slideIndex, scrollSnap, scrollProgress);
          const node = tweenNodes.current[slideIndex];
          if (!node) return;
          if (mode === "parallax") {
            const translate = diff * (-1 * tweenFactor.current) * 100;
            node.style.transform = `translate3d(${translate.toFixed(2)}%, 0, 0)`;
          } else {
            const scaleVal = numberWithinRange(1 - Math.abs(diff * tweenFactor.current), 0.72, 1);
            const opVal = numberWithinRange(
              1 - Math.abs(diff * tweenFactor.current * 1.35),
              0.28,
              1,
            );
            node.style.transform = `scale(${scaleVal.toFixed(3)})`;
            node.style.opacity = opVal.toFixed(3);
          }
        });
      });
    };

    const onReInit = () => {
      setNodes();
      setFactor();
      tween(emblaApi);
    };
    const onScroll = () => tween(emblaApi, "scroll");

    setNodes();
    setFactor();
    tween(emblaApi);
    emblaApi.on("reInit", onReInit).on("scroll", onScroll);

    return () => {
      emblaApi.off("reInit", onReInit).off("scroll", onScroll);
    };
  }, [emblaApi, mode]);

  function toggleAuto() {
    const api = emblaApi?.plugins().autoScroll;
    if (!api) return;
    if (api.isPlaying()) {
      api.stop();
      setAutoPlaying(false);
    } else {
      api.play();
      setAutoPlaying(true);
    }
  }

  const snippets: Record<MotionMode, { label: string; code: string }> = {
    parallax: {
      label: "官方 Tween · Parallax",
      code: `// 监听 scroll 事件，基于 scrollProgress 计算视差位移
const TWEEN_FACTOR_BASE = 0.2
const tweenFactor = TWEEN_FACTOR_BASE * emblaApi.scrollSnapList().length

emblaApi.on('scroll', (emblaApi) => {
  const engine = emblaApi.internalEngine()
  const scrollProgress = emblaApi.scrollProgress()

  emblaApi.scrollSnapList().forEach((scrollSnap, snapIndex) => {
    const diffToTarget = scrollSnap - scrollProgress
    const slidesInSnap = engine.slideRegistry[snapIndex]

    slidesInSnap.forEach((slideIndex) => {
      const translate = diffToTarget * (-1 * tweenFactor) * 100
      tweenNodes[slideIndex].style.transform =
        \`translateX(\${translate}%)\`
    })
  })
})`,
    },
    scale: {
      label: "官方 Tween · Scale & Opacity",
      code: `// 距离目标吸附点越近，缩放越接近 1、越清晰
const TWEEN_FACTOR_BASE = 0.52
const tweenFactor = TWEEN_FACTOR_BASE * emblaApi.scrollSnapList().length

emblaApi.on('scroll', (emblaApi) => {
  const scrollProgress = emblaApi.scrollProgress()

  emblaApi.scrollSnapList().forEach((scrollSnap, snapIndex) => {
    const diffToTarget = scrollSnap - scrollProgress
    // ... 计算当前 snap 包含的 slideIndex

    const tweenValue = 1 - Math.abs(diffToTarget * tweenFactor)
    const scale = Math.min(Math.max(tweenValue, 0.72), 1)
    tweenNodes[slideIndex].style.transform = \`scale(\${scale})\`
    tweenNodes[slideIndex].style.opacity = Math.max(0.28, scale)
  })
})`,
    },
    fade: {
      label: "插件配置 · Fade",
      code: `import Fade from 'embla-carousel-fade'

// 将位移替换为交叉淡化，适合主视觉 Banner
const emblaApi = EmblaCarousel(
  viewportNode,
  { loop: true },
  [Fade()]
)`,
    },
    autoScroll: {
      label: "插件配置 · AutoScroll",
      code: `import AutoScroll from 'embla-carousel-auto-scroll'

// 无尽匀速滚动；stopOnInteraction: false 松手后持续运行
const autoScroll = AutoScroll({
  speed: ${autoSpeed.toFixed(1)},            // 当前设定速度
  stopOnInteraction: false,
  stopOnMouseEnter: true   // 鼠标悬停时自动暂停
})

const emblaApi = EmblaCarousel(
  viewportNode,
  { loop: true, dragFree: true },
  [autoScroll]
)`,
    },
  };

  return (
    <section className="section section--motion" id="motion">
      <div className="wrap">
        <div className="section-head">
          <div className="section-head__meta">
            <span className="mono section-index">02</span>
            <span className="mono section-eyebrow">MOTION CHOREOGRAPHY</span>
          </div>
          <div className="section-head__grid">
            <h2 className="section-title">
              不只是位移，<span className="grad-text">更是镜头语言</span>
            </h2>
            <p className="section-lede">
              Embla 的 <code>scroll</code> 事件与 <code>scrollProgress()</code>{" "}
              像一条高精度时间轴。官方示例正是借此实现视差、缩放与透明度补间——切换以下模式亲自验证。
            </p>
          </div>
        </div>

        <div className="motion-modes" role="tablist" aria-label="动效模式切换">
          {(
            [
              ["parallax", "视差平移", "Parallax"],
              ["scale", "纵深缩放", "Scale & Opacity"],
              ["fade", "交叉淡化", "Fade Plugin"],
              ["autoScroll", "无尽跑马", "AutoScroll"],
            ] as [MotionMode, string, string][]
          ).map(([id, cn, en]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={mode === id}
              className={`motion-mode-tab ${mode === id ? "is-active" : ""}`}
              onClick={() => setMode(id)}
            >
              <strong>{cn}</strong>
              <span className="mono">{en}</span>
            </button>
          ))}
        </div>

        <div className="motion-stage">
          <div className={`motion-stage__left ${mode === "scale" ? "is-scale-mode" : ""}`}>
            <div
              className={`motion-viewport embla ${mode === "scale" ? "motion-viewport--scale" : ""}`}
              ref={emblaRef}
            >
              <div className="motion-container embla__container">
                {gallerySlides.slice(0, 7).map((item, i) => (
                  <div
                    className={`motion-slide embla__slide ${mode === "fade" || mode === "autoScroll" ? "is-plain" : ""}`}
                    key={item.src}
                  >
                    {mode === "scale" ? (
                      <div className="motion-slide__scale-wrap">
                        <img
                          src={asset(item.src)}
                          alt={item.title}
                          loading="lazy"
                          draggable={false}
                        />
                        <div className="motion-slide__tag mono">
                          {String(i + 1).padStart(2, "0")} · {item.en}
                        </div>
                      </div>
                    ) : (
                      <div className="motion-slide__parallax">
                        <div className="motion-slide__layer">
                          <img
                            src={asset(item.src)}
                            alt={item.title}
                            loading="lazy"
                            draggable={false}
                          />
                        </div>
                        <div className="motion-slide__tag mono">
                          {String(i + 1).padStart(2, "0")} · {item.en}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="motion-stage__bar">
              <div className="motion-stage__bar-left">
                <button
                  type="button"
                  className="btn-ghost-sm"
                  disabled={prevBtnDisabled}
                  onClick={onPrevButtonClick}
                  aria-label="上一张"
                >
                  上一张
                </button>
                <div className="mini-dots mini-dots--light">
                  {scrollSnaps.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      className={i === selectedIndex ? "is-on" : ""}
                      onClick={() => onDotButtonClick(i)}
                      aria-label={`第 ${i + 1} 张`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  className="btn-ghost-sm"
                  disabled={nextBtnDisabled}
                  onClick={onNextButtonClick}
                  aria-label="下一张"
                >
                  下一张
                </button>
              </div>

              {mode === "autoScroll" ? (
                <div className="speed-ctrl">
                  <button type="button" className="btn-pill-sm" onClick={toggleAuto}>
                    {autoPlaying ? "暂停传送带" : "继续播放"}
                  </button>
                  <label htmlFor="auto-speed">速度</label>
                  <input
                    id="auto-speed"
                    type="range"
                    min={0.4}
                    max={4}
                    step={0.2}
                    value={autoSpeed}
                    style={{ "--p": `${((autoSpeed - 0.4) / 3.6) * 100}%` } as React.CSSProperties}
                    onChange={(e) => applySpeed(Number(e.target.value))}
                    className="range-input"
                  />
                  <span className="mono">{autoSpeed.toFixed(1)}</span>
                </div>
              ) : (
                <span className="mono motion-stage__note">
                  {mode === "fade"
                    ? "交叉淡化过渡 · 由 Fade 插件驱动"
                    : "滚动时观察图像层与卡框的速度差"}
                </span>
              )}
            </div>
          </div>

          <div className="motion-stage__code">
            <CodeBlock code={snippets[mode].code} label={snippets[mode].label} maxHeight={440} />
            <p className="motion-stage__tip">
              {mode === "parallax" &&
                "原理：外层容器随轨道移动，内层图像根据它与目标吸附点的距离 diffToTarget 反向偏移，产生前后景分离的景深错觉。"}
              {mode === "scale" &&
                "原理：以吸附点与 scrollProgress 的差值作为缩放权重，居中卡片自然放大点亮，两侧卡片退入景深。"}
              {mode === "fade" &&
                "原理：Fade 插件将容器的 transform 锁定，改为通过 scroll 进度计算每张幻灯片的 opacity 透明度叠化。"}
              {mode === "autoScroll" &&
                "原理：插件在内部帧循环中以固定 speed 递增滚动位置并配合 loop 循环重排；拖动/松手后可无缝恢复速度。"}
            </p>
          </div>
        </div>

        <ThumbsSync />
      </div>
    </section>
  );
}

function ThumbsSync() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [emblaMainRef, emblaMainApi] = useEmblaCarousel({ loop: true });
  const [emblaThumbsRef, emblaThumbsApi] = useEmblaCarousel({
    containScroll: "keepSnaps",
    dragFree: true,
    loop: true,
  });

  const onThumbClick = useCallback(
    (index: number) => {
      emblaMainApi?.scrollTo(index);
    },
    [emblaMainApi],
  );

  useEffect(() => {
    if (!emblaMainApi || !emblaThumbsApi) return;
    const onSelect = () => {
      const idx = emblaMainApi.selectedScrollSnap();
      setSelectedIndex(idx);
      emblaThumbsApi.scrollTo(idx);
    };
    onSelect();
    emblaMainApi.on("select", onSelect).on("reInit", onSelect);
    return () => {
      emblaMainApi.off("select", onSelect).off("reInit", onSelect);
    };
  }, [emblaMainApi, emblaThumbsApi]);

  const titles = ["胶片相机", "手冲咖啡", "海岸长椅", "城市几何", "雨后街角", "金色沙丘"];

  return (
    <div className="thumbs-sync">
      <div className="thumbs-sync__intro">
        <span className="mono section-eyebrow">MULTI-INSTANCE SYNC</span>
        <h3>双实例联动：主画廊 × 缩略图导航</h3>
        <p>
          两个完全独立的 Embla 实例，通过 <code>select</code> 事件和 <code>scrollTo()</code>{" "}
          方法互相通话。点击任意缩略图，或在上方大图滑动，观察下方缩略图自动对齐居中。
        </p>
        <div className="thumbs-sync__counter mono">
          ACTIVE INDEX: <b>{String(selectedIndex).padStart(2, "0")}</b> /{" "}
          {String(thumbSlides.length - 1).padStart(2, "0")}
        </div>
      </div>

      <div className="thumbs-sync__stage">
        <div className="thumbs-main embla" ref={emblaMainRef}>
          <div className="thumbs-main__container embla__container">
            {thumbSlides.map((src, i) => (
              <div className="thumbs-main__slide embla__slide" key={src}>
                <img src={asset(src)} alt={titles[i]} loading="lazy" draggable={false} />
                <span className="thumbs-main__label">
                  {String(i + 1).padStart(2, "0")} — {titles[i]}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="thumbs-rail embla" ref={emblaThumbsRef}>
          <div className="thumbs-rail__container embla__container">
            {thumbSlides.map((src, i) => (
              <div className="thumbs-rail__slide embla__slide" key={src}>
                <button
                  type="button"
                  className={i === selectedIndex ? "is-selected" : ""}
                  onClick={() => onThumbClick(i)}
                  aria-label={`查看 ${titles[i]}`}
                  aria-pressed={i === selectedIndex}
                >
                  <img src={asset(src)} alt="" loading="lazy" draggable={false} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
