import { useMemo, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import Fade from "embla-carousel-fade";
import AutoScroll from "embla-carousel-auto-scroll";
import AutoHeight from "embla-carousel-auto-height";
import ClassNames from "embla-carousel-class-names";
import { WheelGesturesPlugin } from "embla-carousel-wheel-gestures";
import type { EmblaPluginType } from "embla-carousel";
import { pluginItems } from "../data/apiData";
import { aspectSlides, gallerySlides, thumbSlides } from "../data/gallery";
import { asset, useDotButton } from "../lib/carouselHooks";
import { CodeBlock } from "./CodeBlock";

export function PluginGallery() {
  return (
    <section className="section section--plugins" id="plugins">
      <div className="wrap">
        <div className="section-head">
          <div className="section-head__meta">
            <span className="mono section-index">03</span>
            <span className="mono section-eyebrow">MODULAR ECOSYSTEM</span>
          </div>
          <div className="section-head__grid">
            <h2 className="section-title">
              像积木一样，<span className="grad-text">按需拼装能力</span>
            </h2>
            <p className="section-lede">
              核心包只保留纯粹的轮播引擎，所有进阶功能都由插件按需组合——不用的代码一行都不会打进你的产物。下面每一幅预览都真实挂载了对应的插件。
            </p>
          </div>
        </div>

        <div className="plugin-shelf">
          {pluginItems.map((p, idx) => (
            <article
              key={p.id}
              className={`plugin-row ${idx % 2 === 1 ? "plugin-row--flip" : ""}`}
              style={{ "--p-accent": p.accent } as React.CSSProperties}
            >
              <div className="plugin-row__stage">
                <PluginPreview id={p.id} />
              </div>
              <div className="plugin-row__info">
                <div className="plugin-row__topline">
                  <span className="mono plugin-num">P.{String(idx + 1).padStart(2, "0")}</span>
                  <span className="mono plugin-meta">{p.meta}</span>
                </div>
                <h3 className="plugin-row__title">
                  {p.name}
                  <span className="plugin-row__cn">{p.tagline}</span>
                </h3>
                <p className="plugin-row__desc">{p.desc}</p>
                <div className="plugin-params" aria-label="核心配置参数">
                  {p.params.map((param) => (
                    <span key={param} className="mono param-chip">
                      {param}
                    </span>
                  ))}
                </div>
                <div className="pkg-inline">
                  <code>{p.pkg}</code>
                  <CopyPkg pkg={p.pkg} />
                </div>
                <details className="plugin-code-details">
                  <summary>查看集成代码</summary>
                  <CodeBlock code={p.code} label={`${p.name.toLowerCase()}.js`} compact />
                </details>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CopyPkg({ pkg }: { pkg: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className={copied ? "is-copied" : ""}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(`pnpm add ${pkg}`);
        } catch {
          // ignore
        }
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1500);
      }}
    >
      {copied ? "已复制" : "复制 pnpm 安装"}
    </button>
  );
}

function PluginPreview({ id }: { id: string }) {
  switch (id) {
    case "autoplay":
      return <AutoplayPreview />;
    case "fade":
      return <FadePreview />;
    case "autoScroll":
      return <AutoScrollPreview />;
    case "wheelGestures":
      return <WheelPreview />;
    case "autoHeight":
      return <AutoHeightPreview />;
    default:
      return <ClassNamesPreview />;
  }
}

function AutoplayPreview() {
  const autoplay = useMemo(() => Autoplay({ delay: 2600, stopOnMouseEnter: true }), []);
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" }, [autoplay]);
  const { selectedIndex, scrollSnaps, onDotButtonClick } = useDotButton(emblaApi);
  const [playing, setPlaying] = useState(true);

  function toggle() {
    const api = emblaApi?.plugins().autoplay;
    if (!api) return;
    if (api.isPlaying()) {
      api.stop();
      setPlaying(false);
    } else {
      api.play();
      setPlaying(true);
    }
  }

  return (
    <div className="pv-box">
      <div className="pv-head">
        <span className="pv-tag mono">AUTOPLAY · 悬停暂停</span>
        <button type="button" className="pv-btn" onClick={toggle}>
          <i className={`pv-status-dot ${playing ? "is-live" : ""}`} />
          {playing ? "自动播放中 · 点击暂停" : "已暂停 · 点击播放"}
        </button>
      </div>
      <div className="embla pv-viewport" ref={emblaRef}>
        <div className="embla__container pv-container">
          {gallerySlides.slice(0, 5).map((item) => (
            <div className="embla__slide pv-slide" key={item.src}>
              <img src={asset(item.src)} alt={item.title} loading="lazy" draggable={false} />
              <div className="pv-caption">
                <strong>{item.title}</strong>
                <span>{item.en}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="pv-dots">
        {scrollSnaps.map((_, i) => (
          <button
            key={i}
            type="button"
            className={i === selectedIndex ? "is-on" : ""}
            onClick={() => onDotButtonClick(i)}
            aria-label={`跳至 ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

function FadePreview() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [Fade()]);
  const { selectedIndex, scrollSnaps, onDotButtonClick } = useDotButton(emblaApi);

  return (
    <div className="pv-box">
      <div className="pv-head">
        <span className="pv-tag mono">FADE · 透明度交叉叠化</span>
        <span className="mono pv-muted">loop: true</span>
      </div>
      <div className="embla pv-viewport" ref={emblaRef}>
        <div className="embla__container pv-container pv-container--fade">
          {gallerySlides.slice(2, 7).map((item) => (
            <div className="embla__slide pv-slide pv-slide--fade" key={item.src}>
              <img src={asset(item.src)} alt={item.title} loading="lazy" draggable={false} />
              <div className="pv-caption">
                <strong>{item.title}</strong>
                <span>{item.en}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="pv-dots">
        {scrollSnaps.map((_, i) => (
          <button
            key={i}
            type="button"
            className={i === selectedIndex ? "is-on" : ""}
            onClick={() => onDotButtonClick(i)}
            aria-label={`跳至 ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

function AutoScrollPreview() {
  const [spd, setSpd] = useState(1.5);
  const plugins = useMemo<EmblaPluginType[]>(
    () => [AutoScroll({ speed: spd, stopOnInteraction: false })],
    [spd],
  );
  const [emblaRef] = useEmblaCarousel({ loop: true, dragFree: true }, plugins);

  return (
    <div className="pv-box">
      <div className="pv-head">
        <span className="pv-tag mono">AUTOSCROLL · 无尽传送带</span>
        <div className="seg-pills seg-pills--xs">
          {[
            [0.8, "慢"],
            [1.8, "中"],
            [3.2, "快"],
          ].map(([val, label]) => (
            <button
              key={label}
              type="button"
              className={spd === val ? "is-on" : ""}
              onClick={() => setSpd(val as number)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="embla pv-viewport pv-viewport--marquee" ref={emblaRef}>
        <div className="embla__container pv-container pv-container--tight">
          {[...gallerySlides.slice(0, 6), ...gallerySlides.slice(6, 10)].map((item, idx) => (
            <div className="embla__slide pv-marquee-card" key={`${item.src}-${idx}`}>
              <img src={asset(item.src)} alt={item.title} loading="lazy" draggable={false} />
              <span>{item.en}</span>
            </div>
          ))}
        </div>
      </div>
      <p className="pv-footnote">可直接用手拖动传送带，松手后它会自动回到设定的匀速继续滚动。</p>
    </div>
  );
}

function WheelPreview() {
  const [enabled, setEnabled] = useState(false);
  const plugins = useMemo<EmblaPluginType[]>(
    () => (enabled ? [WheelGesturesPlugin()] : []),
    [enabled],
  );
  const [emblaRef] = useEmblaCarousel({ dragFree: true, align: "start" }, plugins);

  return (
    <div className="pv-box">
      <div className="pv-head">
        <span className="pv-tag mono">WHEEL GESTURES · 滚轮驱动</span>
        <button
          type="button"
          className={`pv-btn ${enabled ? "is-accent" : ""}`}
          onClick={() => setEnabled((v) => !v)}
        >
          {enabled ? "滚轮驱动已开启" : "开启滚轮驱动"}
        </button>
      </div>
      <div className="embla pv-viewport" ref={emblaRef}>
        <div className="embla__container pv-container pv-container--tight">
          {gallerySlides
            .slice()
            .reverse()
            .map((item, idx) => (
              <div
                className="embla__slide pv-wheel-card"
                key={item.src}
                style={{ "--card-tone": item.tone } as React.CSSProperties}
              >
                <span className="mono">0{(idx % 9) + 1}</span>
                <strong>{item.title}</strong>
                <small>{item.en}</small>
              </div>
            ))}
        </div>
      </div>
      <p className="pv-footnote">
        {enabled
          ? "现在把鼠标移到上面卡片区域滚动滚轮（或双指横滑触控板），页面滚动已让位给横向轮播。再次点击上方按钮可恢复页面滚动。"
          : "为避免劫持你的正常纵向翻页，滚轮驱动默认关闭。点击右上角按钮开启后再试。"}
      </p>
    </div>
  );
}

function AutoHeightPreview() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", containScroll: "trimSnaps" }, [
    AutoHeight(),
  ]);
  const { selectedIndex, scrollSnaps, onDotButtonClick } = useDotButton(emblaApi);

  return (
    <div className="pv-box">
      <div className="pv-head">
        <span className="pv-tag mono">AUTOHEIGHT · 视口平滑伸缩</span>
        <span className="mono pv-muted">高度不一的卡片</span>
      </div>
      <div className="embla pv-viewport pv-viewport--autoheight" ref={emblaRef}>
        <div className="embla__container pv-container pv-container--autoheight">
          {aspectSlides.map((item, idx) => (
            <div className="embla__slide pv-ah-slide" key={item.label}>
              <div className="pv-ah-card" style={{ minHeight: item.minH }}>
                <div className="pv-ah-card__bar" style={{ background: item.accent }} />
                <div className="pv-ah-card__body">
                  <span className="mono">CARD 0{idx + 1}</span>
                  <strong>{item.label}</strong>
                  <p>
                    {idx % 2 === 0
                      ? "这是一段较紧凑的说明文字，观察容器高度随切换平滑收缩。"
                      : "这是一段更长的内容说明。AutoHeight 会读取当前显示幻灯片的真实像素高度并平滑更新容器尺寸，避免布局跳变留下大片空白或裁切文字。"}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="pv-dots">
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
    </div>
  );
}

function ClassNamesPreview() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" }, [ClassNames()]);
  const { selectedIndex, scrollSnaps, onDotButtonClick } = useDotButton(emblaApi);

  return (
    <div className="pv-box">
      <div className="pv-head">
        <span className="pv-tag mono">CLASSNAMES · 状态类自动注入</span>
        <span className="mono pv-muted">.is-snapped</span>
      </div>
      <div className="embla pv-viewport pv-viewport--cn" ref={emblaRef}>
        <div className="embla__container pv-container">
          {thumbSlides.map((src, i) => (
            <div className="embla__slide pv-cn-slide" key={`${src}-${i}`}>
              <img src={asset(src)} alt="" loading="lazy" draggable={false} />
              <span className="pv-cn-badge mono">
                <span className="b-snap">.is-snapped ✓</span>
                <span className="b-plain">.is-in-view</span>
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="pv-dots">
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
    </div>
  );
}
