export interface ApiEntry {
  name: string;
  type: string;
  defaultValue?: string;
  summary: string;
  detail?: string;
  code: string;
  group?: string;
}

export const optionsData: ApiEntry[] = [
  {
    name: "active",
    type: "boolean",
    defaultValue: "true",
    summary: "是否激活轮播。设为 false 时不激活或停用轮播。",
    detail: "常与 breakpoints 搭配使用，根据媒体查询条件在移动端开启、桌面端关闭轮播。",
    code: `EmblaCarousel(viewportNode, { active: false })`,
  },
  {
    name: "align",
    type: `'start' | 'center' | 'end' | AlignFunction`,
    defaultValue: `'center'`,
    summary: "幻灯片相对于视口的对齐基准。",
    detail: "默认 start（起点对齐）。也可传入自定义回调函数，完全接管对齐位置计算。",
    code: `EmblaCarousel(viewportNode, { align: 'center' })`,
  },
  {
    name: "axis",
    type: `'x' | 'y'`,
    defaultValue: `'x'`,
    summary: "选择滚动轴向：水平 x 或垂直 y。",
    detail:
      "切换为 'y' 时需同时在 CSS 中用 flex-direction: column 纵向排列幻灯片，并给定视口高度。",
    code: `EmblaCarousel(viewportNode, { axis: 'y' })`,
  },
  {
    name: "breakpoints",
    type: `Record<string, OptionsType>`,
    defaultValue: "{}",
    summary: "按媒体查询断点覆盖根级配置项。",
    detail:
      "支持 (min-width: 768px) 等任意 CSS 媒体查询，也可写 (prefers-reduced-motion: reduce) 以尊重减少动态效果偏好。",
    code: `EmblaCarousel(viewportNode, {
  slidesToScroll: 1,
  breakpoints: {
    '(min-width: 768px)': { slidesToScroll: 2 }
  }
})`,
  },
  {
    name: "container",
    type: `string | HTMLElement | null`,
    defaultValue: "null",
    summary: "自定义容纳幻灯片的容器元素。",
    detail: "默认选取根视口元素的第一个直接子元素。可传入 CSS 选择器或 HTML 元素引用。",
    code: `EmblaCarousel(viewportNode, { container: '.custom-track' })`,
  },
  {
    name: "containScroll",
    type: `'trimSnaps' | 'keepSnaps' | false`,
    defaultValue: `'trimSnaps'`,
    summary: "修剪首尾多余空白滚动区间，避免越界空滑。",
    detail:
      "trimSnaps 仅保留会触发实际滚动的吸附点；keepSnaps 保留全部吸附点。启用后会覆盖 align 的首尾对齐效果。",
    code: `EmblaCarousel(viewportNode, { containScroll: 'trimSnaps' })`,
  },
  {
    name: "direction",
    type: `'ltr' | 'rtl'`,
    defaultValue: `'ltr'`,
    summary: "内容阅读与滚动方向（从左到右或从右到左）。",
    detail: "设置 'rtl' 时，还需在 HTML dir 属性或 CSS direction 中同步设置 RTL 方向。",
    code: `EmblaCarousel(viewportNode, { direction: 'rtl' })`,
  },
  {
    name: "dragFree",
    type: "boolean",
    defaultValue: "false",
    summary: "启用自由动量滚动（无强制吸附停顿）。",
    detail: "开启后松手后的滑行距离与拖拽力度成正比，直到自然减速停止，适合卡片流与标签选择器。",
    code: `EmblaCarousel(viewportNode, { dragFree: true })`,
  },
  {
    name: "dragThreshold",
    type: "number",
    defaultValue: "10",
    summary: "拖拽判定阈值（像素），仅影响点击事件的触发时机。",
    detail: "与其他轮播库不同，它不影响拖拽何时开始；用于区分「点击按钮」和「轻推轮播」。",
    code: `EmblaCarousel(viewportNode, { dragThreshold: 12 })`,
  },
  {
    name: "duration",
    type: "number",
    defaultValue: "25",
    summary: "调用 API 方法滚动时的动画时长系数。",
    detail:
      "数值越大滚动越慢。它采用引力吸附物理模型而非毫秒单位，且不受手动拖拽影响（拖拽由手势力度决定）。",
    code: `EmblaCarousel(viewportNode, { duration: 35 })`,
  },
  {
    name: "inViewThreshold",
    type: "number",
    defaultValue: "0",
    summary: "IntersectionObserver 判断幻灯片进入视口的交叉比例。",
    detail: "作用于所有幻灯片，与 slidesInView() 方法和 slidesInView 事件联动。",
    code: `EmblaCarousel(viewportNode, { inViewThreshold: 0.5 })`,
  },
  {
    name: "loop",
    type: "boolean",
    defaultValue: "false",
    summary: "启用无限无缝循环。",
    detail:
      "通过按需 translateX/Y 重排边界幻灯片实现。当幻灯片内容不足以无缝填满首尾循环时，会自动安全降级为 false。",
    code: `EmblaCarousel(viewportNode, { loop: true })`,
  },
  {
    name: "skipSnaps",
    type: "boolean",
    defaultValue: "false",
    summary: "允许快速猛推时跳过中间吸附点，一次跨越多张。",
    detail: "当 dragFree 设为 true 时此选项会被忽略（因为自由模式本身就不按吸附点停顿）。",
    code: `EmblaCarousel(viewportNode, { skipSnaps: true })`,
  },
  {
    name: "slides",
    type: `string | NodeListOf<HTMLElement> | HTMLElement[] | null`,
    defaultValue: "null",
    summary: "自定义幻灯片元素集合。",
    detail: "默认选取 container 的所有直接子元素。可传 CSS 选择器或元素数组/NodeList。",
    code: `EmblaCarousel(viewportNode, { slides: '.item' })`,
  },
  {
    name: "slidesToScroll",
    type: `number | 'auto'`,
    defaultValue: "1",
    summary: "每次翻页交互（按钮、圆点、拖拽吸附）跨越的幻灯片分组数量。",
    detail:
      "设为 'auto' 时 Embla 自动计算每个视口可完整容纳的幻灯片数。与 containScroll 搭配效果最佳。",
    code: `EmblaCarousel(viewportNode, { slidesToScroll: 2 })`,
  },
  {
    name: "startIndex",
    type: "number",
    defaultValue: "0",
    summary: "初始定位的吸附点索引（从 0 开始）。",
    detail: "当 slidesToScroll 大于 1 时，吸附点索引不一定等于幻灯片本身的下标。",
    code: `EmblaCarousel(viewportNode, { startIndex: 2 })`,
  },
  {
    name: "watchDrag",
    type: "boolean | WatchDragCallback",
    defaultValue: "true",
    summary: "是否响应鼠标与触摸拖拽事件。",
    detail:
      "设为 false 可禁用拖拽；也可传入自定义回调函数接管拖拽逻辑（会在默认逻辑前执行，返回 false 则拦截默认拖拽）。",
    code: `EmblaCarousel(viewportNode, {
  watchDrag: (emblaApi, evt) => {
    // return false 可阻止本次默认拖拽
  }
})`,
  },
  {
    name: "watchFocus",
    type: "boolean | WatchFocusCallback",
    defaultValue: "true",
    summary: "自动监听幻灯片内部元素的焦点事件。",
    detail: "默认在按钮、链接或输入框获得焦点时触发 slideFocus 事件并平滑滚动到该幻灯片。",
    code: `EmblaCarousel(viewportNode, { watchFocus: false })`,
  },
  {
    name: "watchResize",
    type: "boolean | WatchResizeCallback",
    defaultValue: "true",
    summary: "自动监听容器与幻灯片尺寸变化。",
    detail: "基于 ResizeObserver，尺寸变化时自动调用 reInit() 重新计算布局与吸附点。",
    code: `EmblaCarousel(viewportNode, { watchResize: true })`,
  },
  {
    name: "watchSlides",
    type: "boolean | WatchSlidesCallback",
    defaultValue: "true",
    summary: "自动监听容器内幻灯片的新增与移除。",
    detail: "基于 MutationObserver，动态增删幻灯片时自动重新初始化，无需手动调用 reInit。",
    code: `EmblaCarousel(viewportNode, { watchSlides: true })`,
  },
];

export const eventsData: ApiEntry[] = [
  {
    name: "init",
    type: "(emblaApi: EmblaCarouselType) => void",
    summary: "轮播首次挂载完成时触发。",
    detail: "生命周期内只触发一次，reInit 重新初始化时不会再触发。",
    code: `emblaApi.on('init', (emblaApi) => {})`,
  },
  {
    name: "reInit",
    type: "(emblaApi: EmblaCarouselType) => void",
    summary: "调用 reInit() 或窗口尺寸变化触发重新初始化时执行。",
    detail: "在回调中应重新绑定依赖 DOM 节点的补间引用。",
    code: `emblaApi.on('reInit', (emblaApi) => {})`,
  },
  {
    name: "destroy",
    type: "(emblaApi: EmblaCarouselType) => void",
    summary: "轮播调用 destroy() 销毁时触发。",
    detail: "整个生命周期只触发一次，适合做最终清理。",
    code: `emblaApi.on('destroy', (emblaApi) => {})`,
  },
  {
    name: "select",
    type: "(emblaApi: EmblaCarouselType) => void",
    summary: "当前选中的吸附点发生改变时触发。",
    detail: "由拖拽、scrollNext / scrollPrev / scrollTo 或点击带 focus 的元素触发。",
    code: `emblaApi.on('select', (emblaApi) => {})`,
  },
  {
    name: "scroll",
    type: "(emblaApi: EmblaCarouselType) => void",
    summary: "轮播滚动过程中持续高频触发。",
    detail: "制作视差、缩放、进度条补间的核心事件；若回调较重建议做节流优化。",
    code: `emblaApi.on('scroll', (emblaApi, evt) => {})`,
  },
  {
    name: "settle",
    type: "(emblaApi: EmblaCarouselType) => void",
    summary: "滚动动画完全停止、惯性彻底落定后触发。",
    detail: "当 dragFree 开启或 duration 较大时，从触发滚动到 settle 可能需要更长时间。",
    code: `emblaApi.on('settle', (emblaApi) => {})`,
  },
  {
    name: "resize",
    type: "(emblaApi: EmblaCarouselType) => void",
    summary: "容器或幻灯片尺寸改变时触发。",
    detail: "底层使用 ResizeObserver 实现。",
    code: `emblaApi.on('resize', (emblaApi) => {})`,
  },
  {
    name: "slidesInView",
    type: "(emblaApi: EmblaCarouselType) => void",
    summary: "任意幻灯片进入或离开视口时触发。",
    detail: "常与 emblaApi.slidesInView() 配合做可见区域懒加载。",
    code: `emblaApi.on('slidesInView', (emblaApi) => {})`,
  },
  {
    name: "slidesChanged",
    type: "(emblaApi: EmblaCarouselType) => void",
    summary: "容器内幻灯片被新增或移除时触发。",
    detail: "基于 MutationObserver 监听 DOM 变化。",
    code: `emblaApi.on('slidesChanged', (emblaApi) => {})`,
  },
  {
    name: "slideFocus",
    type: "(emblaApi: EmblaCarouselType) => void",
    summary: "某张幻灯片内的可聚焦元素获得焦点时触发。",
    detail: "如键盘 Tab 切换到幻灯片内的按钮或链接。",
    code: `emblaApi.on('slideFocus', (emblaApi) => {})`,
  },
  {
    name: "pointerDown",
    type: "(emblaApi: EmblaCarouselType, evt: MouseEvent | TouchEvent) => void",
    summary: "用户在轮播上按下指针（手指或鼠标按键）时触发。",
    detail: "由 touchstart 或 mousedown 事件触发。",
    code: `emblaApi.on('pointerDown', (emblaApi, evt) => {})`,
  },
  {
    name: "pointerUp",
    type: "(emblaApi: EmblaCarouselType, evt: MouseEvent | TouchEvent) => void",
    summary: "用户松开指针离开轮播时触发。",
    detail: "由 touchend 或 mouseup 事件触发。",
    code: `emblaApi.on('pointerUp', (emblaApi, evt) => {})`,
  },
];

export const methodsData: ApiEntry[] = [
  {
    name: "rootNode",
    type: "() => HTMLElement",
    summary: "获取包裹整个轮播的根元素。",
    code: `const root = emblaApi.rootNode()`,
  },
  {
    name: "containerNode",
    type: "() => HTMLElement",
    summary: "获取承载所有幻灯片的轨道容器元素。",
    code: `const container = emblaApi.containerNode()`,
  },
  {
    name: "slideNodes",
    type: "() => HTMLElement[]",
    summary: "获取所有幻灯片 DOM 元素数组。",
    code: `const slides = emblaApi.slideNodes()`,
  },
  {
    name: "scrollNext",
    type: "(jump?: boolean) => void",
    summary: "滚动到下一个吸附点。",
    detail: "jump 为 true 时跳过过渡动画立即跳转。loop 关闭且已在末尾时无效。",
    code: `emblaApi.scrollNext()`,
  },
  {
    name: "scrollPrev",
    type: "(jump?: boolean) => void",
    summary: "滚动到上一个吸附点。",
    detail: "jump 为 true 时立即跳转不播放动画。",
    code: `emblaApi.scrollPrev()`,
  },
  {
    name: "scrollTo",
    type: "(index: number, jump?: boolean) => void",
    summary: "滚动到指定索引的吸附点。",
    detail: "启用 loop 时会自动选择最近的绕行方向。",
    code: `emblaApi.scrollTo(3)`,
  },
  {
    name: "canScrollNext",
    type: "() => boolean",
    summary: "判断当前是否还能向后滚动。",
    detail: "loop 开启时只要有多余吸附点恒为 true。",
    code: `if (emblaApi.canScrollNext()) emblaApi.scrollNext()`,
  },
  {
    name: "canScrollPrev",
    type: "() => boolean",
    summary: "判断当前是否还能向前滚动。",
    code: `if (emblaApi.canScrollPrev()) emblaApi.scrollPrev()`,
  },
  {
    name: "selectedScrollSnap",
    type: "() => number",
    summary: "获取当前选中的吸附点索引。",
    code: `const index = emblaApi.selectedScrollSnap()`,
  },
  {
    name: "previousScrollSnap",
    type: "() => number",
    summary: "获取上一次选中的吸附点索引。",
    code: `const prev = emblaApi.previousScrollSnap()`,
  },
  {
    name: "scrollSnapList",
    type: "() => number[]",
    summary: "获取全部吸附点位置数组（每项为 0–1 的进度比例）。",
    code: `const snaps = emblaApi.scrollSnapList()`,
  },
  {
    name: "scrollProgress",
    type: "() => number",
    summary: "返回当前整体滚动进度（0 到 1 之间的小数）。",
    detail: "例如 0.5 表示已滚动全程的 50%，非常适合驱动进度条与补间。",
    code: `const progress = emblaApi.scrollProgress()`,
  },
  {
    name: "slidesInView",
    type: "() => number[]",
    summary: "返回当前在视口内可见的幻灯片索引数组。",
    detail: "受 inViewThreshold 配置项影响。",
    code: `const visible = emblaApi.slidesInView()`,
  },
  {
    name: "slidesNotInView",
    type: "() => number[]",
    summary: "返回当前不在视口内的幻灯片索引数组。",
    code: `const hidden = emblaApi.slidesNotInView()`,
  },
  {
    name: "internalEngine",
    type: "() => EngineType",
    summary: "暴露 Embla 内部引擎对象（高级/插件开发专用）。",
    detail: "官方建议日常业务代码避免直接调用，仅在编写插件或深度定制时使用。",
    code: `const engine = emblaApi.internalEngine()`,
  },
  {
    name: "reInit",
    type: "(options?: OptionsType, plugins?: EmblaPluginType[]) => void",
    summary: "在运行时硬重置轮播，应用新的配置或插件实例。",
    detail: "重新初始化后 on() 订阅的事件仍然保留，无需重新绑定。",
    code: `emblaApi.reInit({ loop: true }, [Autoplay()])`,
  },
  {
    name: "plugins",
    type: "() => Record<string, EmblaPluginApiType>",
    summary: "返回已挂载插件的 API 字典（键为插件名）。",
    code: `emblaApi.plugins().autoplay?.stop()`,
  },
  {
    name: "destroy",
    type: "() => void",
    summary: "永久销毁轮播实例并移除全部事件监听。",
    detail: "不可逆操作，专用于组件卸载时的资源清理。",
    code: `emblaApi.destroy()`,
  },
  {
    name: "on",
    type: "(event: EmblaEventType, callback) => EmblaCarouselType",
    summary: "订阅一个 Embla 事件，支持链式调用。",
    detail: "通过 on 注册的监听器在 reInit 后会继续保留。",
    code: `emblaApi.on('select', onSelect).on('scroll', onScroll)`,
  },
  {
    name: "off",
    type: "(event: EmblaEventType, callback) => EmblaCarouselType",
    summary: "取消订阅指定事件。",
    detail: "必须传入与 on 时完全相同的函数引用才能成功移除。",
    code: `emblaApi.off('select', onSelect)`,
  },
  {
    name: "emit",
    type: "(event: EmblaEventType) => void",
    summary: "手动触发一个 Embla 事件。",
    detail: "只通知事件监听器，不会触发 Embla 自身的内部行为。",
    code: `emblaApi.emit('select')`,
  },
];

export interface PluginItem {
  id: string;
  name: string;
  pkg: string;
  tagline: string;
  desc: string;
  meta: string;
  params: string[];
  accent: string;
  code: string;
}

export const pluginItems: PluginItem[] = [
  {
    id: "autoplay",
    params: ["delay", "stopOnMouseEnter", "stopOnInteraction", "playOnInit", "jump"],
    name: "Autoplay",
    pkg: "embla-carousel-autoplay",
    tagline: "自动轮播播放机",
    desc: "支持悬停自动暂停（stopOnMouseEnter）与实例级播放/停止控制。把鼠标移入画面试试悬停暂停，或点击右上角按钮手动切换。",
    meta: "官方插件 · 交互演示",
    accent: "#8ab4f8",
    code: `import Autoplay from 'embla-carousel-autoplay'

const autoplay = Autoplay({ delay: 3200, stopOnMouseEnter: true })
EmblaCarousel(viewportNode, { loop: true }, [autoplay])`,
  },
  {
    id: "fade",
    params: ["opacity 叠化驱动", "零额外配置参数", "兼容 loop 与拖拽"],
    name: "Fade",
    pkg: "embla-carousel-fade",
    tagline: "柔和交叉淡化",
    desc: "将幻灯片过渡从位移替换为透明度交叉淡化，适合做全屏 Banner、主视觉大片切换与摄影作品集。",
    meta: "官方插件 · 交叉淡化",
    accent: "#c1a8e2",
    code: `import Fade from 'embla-carousel-fade'

EmblaCarousel(
  viewportNode,
  { loop: true },
  [Fade()]
)`,
  },
  {
    id: "autoScroll",
    params: ["speed", "direction", "startDelay", "stopOnMouseEnter", "stopOnInteraction"],
    name: "AutoScroll",
    pkg: "embla-carousel-auto-scroll",
    tagline: "匀速无尽跑马灯",
    desc: "像传送带一样连续不断滚动，松手后平滑恢复到设定速度。品牌 Logo 墙、合作伙伴展示、照片流的最佳选择。",
    meta: "官方插件 · 连续滚动",
    accent: "#88babf",
    code: `import AutoScroll from 'embla-carousel-auto-scroll'

EmblaCarousel(
  viewportNode,
  { loop: true, dragFree: true },
  [AutoScroll({ speed: 1.2, stopOnInteraction: false })]
)`,
  },
  {
    id: "wheelGestures",
    params: ["wheelDraggingClass", "forceWheelAxis", "target"],
    name: "WheelGestures",
    pkg: "embla-carousel-wheel-gestures",
    tagline: "触控板与滚轮手势",
    desc: "把鼠标滚轮与触控板双指横向滑动直接转化为轮播滚动，在桌面端浏览横向画廊时如丝般顺滑。将鼠标悬停到右侧轨道直接滚动滚轮试试。",
    meta: "生态插件 · 滚轮驱动",
    accent: "#8ab4f8",
    code: `import { WheelGesturesPlugin } from 'embla-carousel-wheel-gestures'

EmblaCarousel(
  viewportNode,
  { dragFree: true },
  [WheelGesturesPlugin()]
)`,
  },
  {
    id: "autoHeight",
    params: ["零额外配置参数", "推荐配合 align: start", "按当前幻灯片伸缩"],
    name: "AutoHeight",
    pkg: "embla-carousel-auto-height",
    tagline: "高度自适应容器",
    desc: "根据当前显示幻灯片的真实高度自动平滑调整视口高度。切换下面不同高度的卡片，观察外框轮廓的平滑伸缩。",
    meta: "官方插件 · 动态高度",
    accent: "#c1a8e2",
    code: `import AutoHeight from 'embla-carousel-auto-height'

EmblaCarousel(
  viewportNode,
  { align: 'start', containScroll: 'trimSnaps' },
  [AutoHeight()]
)`,
  },
  {
    id: "classNames",
    params: ["snapped", "inView", "dragging", "draggable"],
    name: "ClassNames",
    pkg: "embla-carousel-class-names",
    tagline: "状态类名注入器",
    desc: "自动为幻灯片添加 is-snapped / is-in-view / is-prev / is-next 状态类名，让你用纯 CSS 就能写出有层次的选中态放大与色彩过渡。",
    meta: "官方插件 · 纯 CSS 驱动",
    accent: "#88babf",
    code: `import ClassNames from 'embla-carousel-class-names'

EmblaCarousel(
  viewportNode,
  { loop: true },
  [ClassNames()]
)

/* CSS 中直接使用 .is-snapped 选中态 */`,
  },
];

export const migrationRows = [
  { from: "startIndex", to: "startSnap", note: "初始吸附点参数更名，语义更清晰" },
  { from: "watchDrag", to: "draggable", note: "类型精简为 boolean，禁用拖拽更直观" },
  { from: "watchFocus", to: "focus", note: "聚焦自动滚动开关改为 focus" },
  { from: "watchResize", to: "resize", note: "尺寸监听开关改为 resize" },
  { from: "watchSlides", to: "slideChanges", note: "幻灯片增删监听改为 slideChanges" },
  { from: "—（新增）", to: "inViewMargin", note: "IntersectionObserver rootMargin 自定义边距" },
  { from: "—（新增）", to: "ssr", note: "以百分比声明幻灯片宽度，无需浏览器测量即可预计算吸附点" },
];
