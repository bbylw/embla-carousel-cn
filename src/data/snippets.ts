export interface QuickStartSet {
  installPnpm: string;
  installNpm: string;
  structure: string;
  api: string;
  style: string;
  pluginInstall: string;
  pluginUsage: string;
}

export const quickStartSnippets: Record<string, QuickStartSet> = {
  vanilla: {
    installPnpm: "pnpm add embla-carousel",
    installNpm: "npm install embla-carousel --save",
    structure:
      '<div class="embla">\n  <div class="embla__viewport">\n    <div class="embla__container">\n      <div class="embla__slide">Slide 1</div>\n      <div class="embla__slide">Slide 2</div>\n      <div class="embla__slide">Slide 3</div>\n    </div>\n  </div>\n\n  <button class="embla__prev">Scroll to prev</button>\n  <button class="embla__next">Scroll to next</button>\n</div>',
    api: "import EmblaCarousel from 'embla-carousel'\n\nconst wrapperNode = document.querySelector('.embla')\nconst viewportNode = wrapperNode.querySelector('.embla__viewport')\nconst prevButtonNode = wrapperNode.querySelector('.embla__prev')\nconst nextButtonNode = wrapperNode.querySelector('.embla__next')\n\nconst emblaApi = EmblaCarousel(viewportNode, { loop: false })\n\nprevButtonNode.addEventListener('click', () => emblaApi.scrollPrev(), false)\nnextButtonNode.addEventListener('click', () => emblaApi.scrollNext(), false)",
    style:
      ".embla__viewport {\n  overflow: hidden;\n}\n\n.embla__container {\n  display: flex;\n  touch-action: pan-y pinch-zoom;\n}\n\n.embla__slide {\n  flex: 0 0 100%;\n  min-width: 0;\n}",
    pluginInstall: "pnpm add embla-carousel-autoplay",
    pluginUsage:
      "import EmblaCarousel from 'embla-carousel'\nimport Autoplay from 'embla-carousel-autoplay'\n\nconst wrapperNode = document.querySelector('.embla')\nconst viewportNode = wrapperNode.querySelector('.embla__viewport')\nconst prevButtonNode = wrapperNode.querySelector('.embla__prev')\nconst nextButtonNode = wrapperNode.querySelector('.embla__next')\n\nconst emblaApi = EmblaCarousel(viewportNode, { loop: false }, [Autoplay()])\n\nprevButtonNode.addEventListener('click', () => emblaApi.scrollPrev(), false)\nnextButtonNode.addEventListener('click', () => emblaApi.scrollNext(), false)\n\nemblaApi.plugins().autoplay?.play()",
  },
  react: {
    installPnpm: "pnpm add embla-carousel-react",
    installNpm: "npm install embla-carousel-react --save",
    structure:
      'import React from \'react\'\nimport useEmblaCarousel from \'embla-carousel-react\'\n\nexport function EmblaCarousel() {\n  const [emblaRef] = useEmblaCarousel()\n\n  return (\n    <div className="embla">\n      <div className="embla__viewport" ref={emblaRef}>\n        <div className="embla__container">\n          <div className="embla__slide">Slide 1</div>\n          <div className="embla__slide">Slide 2</div>\n          <div className="embla__slide">Slide 3</div>\n        </div>\n      </div>\n\n      <button className="embla__prev">Scroll to prev</button>\n      <button className="embla__next">Scroll to next</button>\n    </div>\n  )\n}',
    api: 'import React from \'react\'\nimport useEmblaCarousel from \'embla-carousel-react\'\n\nexport function EmblaCarousel() {\n  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false })\n\n  const scrollPrev = () => emblaApi?.scrollPrev()\n  const scrollNext = () => emblaApi?.scrollNext()\n\n  return (\n    <div className="embla">\n      <div className="embla__viewport" ref={emblaRef}>\n        <div className="embla__container">\n          <div className="embla__slide">Slide 1</div>\n          <div className="embla__slide">Slide 2</div>\n          <div className="embla__slide">Slide 3</div>\n        </div>\n      </div>\n\n      <button className="embla__prev" onClick={scrollPrev}>\n        Scroll to prev\n      </button>\n      <button className="embla__next" onClick={scrollNext}>\n        Scroll to next\n      </button>\n    </div>\n  )\n}',
    style: "",
    pluginInstall: "pnpm add embla-carousel-autoplay",
    pluginUsage:
      'import React, { useEffect } from \'react\'\nimport useEmblaCarousel from \'embla-carousel-react\'\nimport Autoplay from \'embla-carousel-autoplay\'\n\nexport function EmblaCarousel() {\n  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false }, [Autoplay()])\n\n  const scrollPrev = () => emblaApi?.scrollPrev()\n  const scrollNext = () => emblaApi?.scrollNext()\n\n  useEffect(() => {\n    if (!emblaApi) return\n    emblaApi.plugins().autoplay?.play()\n  }, [emblaApi])\n\n  return (\n    <div className="embla">\n      <div className="embla__viewport" ref={emblaRef}>\n        <div className="embla__container">\n          <div className="embla__slide">Slide 1</div>\n          <div className="embla__slide">Slide 2</div>\n          <div className="embla__slide">Slide 3</div>\n        </div>\n      </div>\n\n      <button className="embla__prev" onClick={scrollPrev}>\n        Scroll to prev\n      </button>\n      <button className="embla__next" onClick={scrollNext}>\n        Scroll to next\n      </button>\n    </div>\n  )\n}',
  },
  vue: {
    installPnpm: "pnpm add embla-carousel-vue",
    installNpm: "npm install embla-carousel-vue --save",
    structure:
      '<script setup>\nimport useEmblaCarousel from \'embla-carousel-vue\'\n\nconst [emblaRef] = useEmblaCarousel()\n</script>\n\n<template>\n  <div class="embla">\n    <div class="embla__viewport" ref="emblaRef">\n      <div class="embla__container">\n        <div class="embla__slide">Slide 1</div>\n        <div class="embla__slide">Slide 2</div>\n        <div class="embla__slide">Slide 3</div>\n      </div>\n    </div>\n\n    <button class="embla__prev">Scroll to prev</button>\n    <button class="embla__next">Scroll to next</button>\n  </div>\n</template>',
    api: '<script setup>\nimport useEmblaCarousel from \'embla-carousel-vue\'\n\nconst [emblaRef, emblaApi] = useEmblaCarousel({ loop: false })\n\nconst scrollPrev = () => emblaApi.value?.scrollPrev()\nconst scrollNext = () => emblaApi.value?.scrollNext()\n</script>\n\n<template>\n  <div class="embla">\n    <div class="embla__viewport" ref="emblaRef">\n      <div class="embla__container">\n        <div class="embla__slide">Slide 1</div>\n        <div class="embla__slide">Slide 2</div>\n        <div class="embla__slide">Slide 3</div>\n      </div>\n    </div>\n\n    <button class="embla__prev" @click="scrollPrev">Scroll to prev</button>\n    <button class="embla__next" @click="scrollNext">Scroll to next</button>\n  </div>\n</template>',
    style: "",
    pluginInstall: "pnpm add embla-carousel-autoplay",
    pluginUsage:
      '<script setup>\nimport { watch } from \'vue\'\nimport useEmblaCarousel from \'embla-carousel-vue\'\nimport Autoplay from \'embla-carousel-autoplay\'\n\nconst [emblaRef, emblaApi] = useEmblaCarousel({ loop: false }, [Autoplay()])\n\nconst scrollPrev = () => emblaApi.value?.scrollPrev()\nconst scrollNext = () => emblaApi.value?.scrollNext()\n\nwatch(\n  emblaApi,\n  (api) => {\n    if (!api) return\n    api.plugins().autoplay?.play()\n  },\n  { immediate: true }\n)\n</script>\n\n<template>\n  <div class="embla">\n    <div class="embla__viewport" ref="emblaRef">\n      <div class="embla__container">\n        <div class="embla__slide">Slide 1</div>\n        <div class="embla__slide">Slide 2</div>\n        <div class="embla__slide">Slide 3</div>\n      </div>\n    </div>\n\n    <button class="embla__prev" @click="scrollPrev">Scroll to prev</button>\n    <button class="embla__next" @click="scrollNext">Scroll to next</button>\n  </div>\n</template>',
  },
  svelte: {
    installPnpm: "pnpm add embla-carousel-svelte",
    installNpm: "npm install embla-carousel-svelte --save",
    structure:
      '<script>\n  import useEmblaCarousel from \'embla-carousel-svelte\'\n</script>\n\n<div class="embla">\n  <div class="embla__viewport" use:useEmblaCarousel>\n    <div class="embla__container">\n      <div class="embla__slide">Slide 1</div>\n      <div class="embla__slide">Slide 2</div>\n      <div class="embla__slide">Slide 3</div>\n    </div>\n  </div>\n\n  <button class="embla__prev">Scroll to prev</button>\n  <button class="embla__next">Scroll to next</button>\n</div>',
    api: '<script>\n  import useEmblaCarousel from \'embla-carousel-svelte\'\n\n  let emblaApi\n  let options = { loop: false }\n\n  const scrollPrev = () => emblaApi?.scrollPrev()\n  const scrollNext = () => emblaApi?.scrollNext()\n\n  const onInit = (event) => {\n    emblaApi = event.detail\n  }\n</script>\n\n<div class="embla">\n  <div\n    class="embla__viewport"\n    on:emblaInit={onInit}\n    use:useEmblaCarousel={{ options }}\n  >\n    <div class="embla__container">\n      <div class="embla__slide">Slide 1</div>\n      <div class="embla__slide">Slide 2</div>\n      <div class="embla__slide">Slide 3</div>\n    </div>\n  </div>\n\n  <button class="embla__prev" on:click={scrollPrev}>Scroll to prev</button>\n  <button class="embla__next" on:click={scrollNext}>Scroll to next</button>\n</div>',
    style: "",
    pluginInstall: "pnpm add embla-carousel-autoplay",
    pluginUsage:
      '<script>\n  import useEmblaCarousel from \'embla-carousel-svelte\'\n  import Autoplay from \'embla-carousel-autoplay\'\n\n  let options = { loop: false }\n  let plugins = [Autoplay()]\n\n  const scrollPrev = () => emblaApi?.scrollPrev()\n  const scrollNext = () => emblaApi?.scrollNext()\n\n  const onInit = (event) => {\n    emblaApi = event.detail\n    emblaApi.plugins().autoplay?.play()\n  }\n</script>\n\n<div class="embla">\n  <div\n    class="embla__viewport"\n    on:emblaInit={onInit}\n    use:useEmblaCarousel={{ options, plugins }}\n  >\n    <div class="embla__container">\n      <div class="embla__slide">Slide 1</div>\n      <div class="embla__slide">Slide 2</div>\n      <div class="embla__slide">Slide 3</div>\n    </div>\n  </div>\n\n  <button class="embla__prev" on:click={scrollPrev}>Scroll to prev</button>\n  <button class="embla__next" on:click={scrollNext}>Scroll to next</button>\n</div>',
  },
  solid: {
    installPnpm: "pnpm add embla-carousel-solid",
    installNpm: "npm install embla-carousel-solid --save",
    structure:
      'import useEmblaCarousel from \'embla-carousel-solid\'\n\nexport function EmblaCarousel() {\n  const [emblaRef] = useEmblaCarousel()\n\n  return (\n    <div class="embla">\n      <div class="embla__viewport" ref={emblaRef}>\n        <div class="embla__container">\n          <div class="embla__slide">Slide 1</div>\n          <div class="embla__slide">Slide 2</div>\n          <div class="embla__slide">Slide 3</div>\n        </div>\n      </div>\n\n      <button class="embla__prev">Scroll to prev</button>\n      <button class="embla__next">Scroll to next</button>\n    </div>\n  )\n}',
    api: 'import useEmblaCarousel from \'embla-carousel-solid\'\n\nexport function EmblaCarousel() {\n  const [emblaRef, emblaApi] = useEmblaCarousel(() => ({ loop: false }))\n\n  const scrollPrev = () => emblaApi()?.scrollPrev()\n  const scrollNext = () => emblaApi()?.scrollNext()\n\n  return (\n    <div class="embla">\n      <div class="embla__viewport" ref={emblaRef}>\n        <div class="embla__container">\n          <div class="embla__slide">Slide 1</div>\n          <div class="embla__slide">Slide 2</div>\n          <div class="embla__slide">Slide 3</div>\n        </div>\n      </div>\n\n      <button class="embla__prev" onClick={scrollPrev}>\n        Scroll to prev\n      </button>\n      <button class="embla__next" onClick={scrollNext}>\n        Scroll to next\n      </button>\n    </div>\n  )\n}',
    style: "",
    pluginInstall: "pnpm add embla-carousel-autoplay",
    pluginUsage:
      'import { createEffect, on } from \'solid-js\'\nimport useEmblaCarousel from \'embla-carousel-solid\'\nimport Autoplay from \'embla-carousel-autoplay\'\n\nexport function EmblaCarousel() {\n  const [emblaRef, emblaApi] = useEmblaCarousel(\n    () => ({ loop: false }),\n    () => [Autoplay()]\n  )\n\n  const scrollPrev = () => emblaApi()?.scrollPrev()\n  const scrollNext = () => emblaApi()?.scrollNext()\n\n  createEffect(\n    on(emblaApi, (api) => {\n      if (!api) return\n      api.plugins().autoplay?.play()\n    })\n  )\n\n  return (\n    <div class="embla">\n      <div class="embla__viewport" ref={emblaRef}>\n        <div class="embla__container">\n          <div class="embla__slide">Slide 1</div>\n          <div class="embla__slide">Slide 2</div>\n          <div class="embla__slide">Slide 3</div>\n        </div>\n      </div>\n\n      <button class="embla__prev" onClick={scrollPrev}>\n        Scroll to prev\n      </button>\n      <button class="embla__next" onClick={scrollNext}>\n        Scroll to next\n      </button>\n    </div>\n  )\n}',
  },
  cdn: {
    installPnpm: '<script src="https://unpkg.com/embla-carousel/embla-carousel.umd.js"></script>',
    installNpm: '<script src="https://unpkg.com/embla-carousel/embla-carousel.umd.js"></script>',
    structure:
      '<div class="embla">\n  <div class="embla__viewport">\n    <div class="embla__container">\n      <div class="embla__slide">Slide 1</div>\n      <div class="embla__slide">Slide 2</div>\n      <div class="embla__slide">Slide 3</div>\n    </div>\n  </div>\n\n  <!-- Optional: Add navigation controls here -->\n</div>',
    api: "<script type=\"text/javascript\">\n  const wrapperNode = document.querySelector('.embla')\n  const viewportNode = wrapperNode.querySelector('.embla__viewport')\n  const prevButtonNode = wrapperNode.querySelector('.embla__prev')\n  const nextButtonNode = wrapperNode.querySelector('.embla__next')\n\n  const emblaApi = EmblaCarousel(viewportNode, { loop: false })\n\n  prevButtonNode.addEventListener('click', () => emblaApi.scrollPrev(), false)\n  nextButtonNode.addEventListener('click', () => emblaApi.scrollNext(), false)\n</script>",
    style:
      ".embla__viewport {\n  overflow: hidden;\n}\n\n.embla__container {\n  display: flex;\n  touch-action: pan-y pinch-zoom;\n}\n\n.embla__slide {\n  flex: 0 0 100%;\n  min-width: 0;\n}",
    pluginInstall: "",
    pluginUsage:
      '<script src="https://unpkg.com/embla-carousel/embla-carousel.umd.js"></script>\n<script src="https://unpkg.com/embla-carousel-autoplay/embla-carousel-autoplay.umd.js"></script>',
  },
};

export const defaultOptionsCode =
  "const defaultOptions = {\n  align: 'center',\n  axis: 'x',\n  container: null,\n  slides: null,\n  containScroll: 'trimSnaps',\n  direction: 'ltr',\n  slidesToScroll: 1,\n  inViewThreshold: 0,\n  breakpoints: {},\n  dragFree: false,\n  dragThreshold: 10,\n  loop: false,\n  skipSnaps: false,\n  duration: 25,\n  startIndex: 0,\n  active: true,\n  watchDrag: true,\n  watchResize: true,\n  watchSlides: true,\n  watchFocus: true\n}";
