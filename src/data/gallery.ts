export interface SlideItem {
  src: string;
  title: string;
  en: string;
  tag: string;
  tone: string;
}

export const gallerySlides: SlideItem[] = [
  {
    src: "images/gallery-01.webp",
    title: "暮色山脊",
    en: "Dusk Ridgeline",
    tag: "光学风景",
    tone: "#8ab4f8",
  },
  {
    src: "images/gallery-02.webp",
    title: "星夜雪峰",
    en: "Alpine Nocturne",
    tag: "长曝光",
    tone: "#c1a8e2",
  },
  {
    src: "images/gallery-03.webp",
    title: "雾林呼吸",
    en: "Misty Canopy",
    tag: "自然肌理",
    tone: "#88babf",
  },
  {
    src: "images/gallery-04.webp",
    title: "群峰棱线",
    en: "Granite Horizon",
    tag: "山岳地理",
    tone: "#8ab4f8",
  },
  {
    src: "images/gallery-05.webp",
    title: "碧蓝浅湾",
    en: "Turquoise Shore",
    tag: "海岸光谱",
    tone: "#88babf",
  },
  {
    src: "images/gallery-06.webp",
    title: "混凝土秩序",
    en: "Concrete Rhythm",
    tag: "粗野建筑",
    tone: "#c1a8e2",
  },
  {
    src: "images/gallery-07.webp",
    title: "沙丘曲线",
    en: "Dune Contours",
    tag: "光影几何",
    tone: "#8ab4f8",
  },
  {
    src: "images/gallery-08.webp",
    title: "霓虹夜幕",
    en: "Midnight Neon",
    tag: "城市切片",
    tone: "#c1a8e2",
  },
  {
    src: "images/gallery-09.webp",
    title: "林间光束",
    en: "Forest Filter",
    tag: "丁达尔光",
    tone: "#88babf",
  },
  {
    src: "images/gallery-10.webp",
    title: "旷野倒影",
    en: "Still Waters",
    tag: "静谧镜面",
    tone: "#8ab4f8",
  },
];

export const thumbSlides: string[] = [
  "images/official-1.webp",
  "images/official-2.webp",
  "images/official-3.webp",
  "images/official-4.webp",
  "images/official-5.webp",
  "images/gallery-07.webp",
];

export const aspectSlides: { src: string; label: string; minH: string; accent: string }[] = [
  { src: "images/official-1.webp", label: "胶片相机", minH: "180px", accent: "#8ab4f8" },
  { src: "images/official-2.webp", label: "手冲热咖", minH: "290px", accent: "#c1a8e2" },
  { src: "images/official-3.webp", label: "海边长椅", minH: "210px", accent: "#88babf" },
  { src: "images/official-4.webp", label: "熨斗大厦", minH: "330px", accent: "#8ab4f8" },
  { src: "images/official-5.webp", label: "雨后街角", minH: "195px", accent: "#c1a8e2" },
  { src: "images/gallery-07.webp", label: "沙漠光影", minH: "270px", accent: "#88babf" },
];
