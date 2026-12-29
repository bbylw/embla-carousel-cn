import { useMemo } from "react";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import { Logo } from "./Logo";

export function Footer() {
  const plugins = useMemo(() => [AutoScroll({ speed: 1.1, stopOnInteraction: false })], []);
  const [emblaRef] = useEmblaCarousel({ loop: true, dragFree: true }, plugins);

  const phrases = [
    ["Fluid motion", "顺滑物理惯性"],
    ["Precision swipe", "精准指尖触控"],
    ["Zero dependencies", "轻量零依赖"],
    ["Framework agnostic", "框架无关"],
  ];

  return (
    <footer className="site-footer">
      <div className="footer-marquee-wrap" aria-label="可拖拽品牌标语轮播">
        <div className="embla footer-marquee" ref={emblaRef}>
          <div className="embla__container footer-marquee__container">
            {Array.from({ length: 3 }).flatMap((_, rep) =>
              phrases.map(([en, cn]) => (
                <div className="footer-marquee__slide embla__slide" key={`${rep}-${en}`}>
                  <span className="footer-marquee__en">{en}</span>
                  <i className="footer-marquee__orb" aria-hidden="true" />
                  <span className="footer-marquee__cn">{cn}</span>
                  <i className="footer-marquee__orb" aria-hidden="true" />
                </div>
              )),
            )}
          </div>
        </div>
        <p className="footer-marquee__hint mono">
          GRAB &amp; DRAG · 这条字幕带本身也是一个可以拖拽的 Embla 实例
        </p>
      </div>

      <div className="wrap footer-main">
        <div className="footer-col footer-col--brand">
          <Logo />
          <p className="footer-desc">
            轻量、零依赖、基于物理惯性的现代轮播引擎。为 Android、iOS 触控手感与桌面鼠标精度而生。
          </p>
          <p className="footer-license mono">MIT LICENSE · BY DAVID JERLEKE</p>
        </div>

        <div className="footer-col">
          <h4>本页章节</h4>
          <a href="#lab">参数实验室</a>
          <a href="#motion">动效编舞台</a>
          <a href="#plugins">插件生态</a>
          <a href="#api">API 字典与 v9</a>
          <a href="#start">快速开始</a>
        </div>

        <div className="footer-col">
          <h4>资源</h4>
          <a
            href="https://github.com/davidjerleke/embla-carousel"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a href="https://www.embla-carousel.com" target="_blank" rel="noopener noreferrer">
            官方英文文档
          </a>
          <a
            href="https://www.npmjs.com/package/embla-carousel"
            target="_blank"
            rel="noopener noreferrer"
          >
            npm
          </a>
          <a
            href="https://github.com/davidjerleke/embla-carousel/releases"
            target="_blank"
            rel="noopener noreferrer"
          >
            Releases
          </a>
          <a
            href="https://github.com/davidjerleke/embla-carousel/blob/master/LICENSE"
            target="_blank"
            rel="noopener noreferrer"
          >
            MIT License
          </a>
        </div>
      </div>

      <div className="footer-wordmark-wrap" aria-hidden="true">
        <div className="footer-wordmark">EMBLA</div>
      </div>

      <div className="wrap footer-bottom mono">
        <span>© 2026 Embla Carousel · 保留所有权利</span>
        <a href="#top">回到顶部</a>
      </div>
    </footer>
  );
}
