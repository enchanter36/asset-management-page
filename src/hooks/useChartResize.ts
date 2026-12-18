export default function () {
  // let proxy: ComponentInternalInstance | null;
  const proxy = getCurrentInstance();

  onMounted(() => {
    window.addEventListener("resize", resize);
  });

  onBeforeUnmount(() => {
    window.removeEventListener("resize", resize);
  });

  if (proxy?.exposed?.detectedDom && proxy.exposed.detectedDom.length > 0) {
    proxy.exposed.detectedDom.forEach((element: HTMLElement) => {
      useResizeObserver(element, resize);
    });
  }

  function resize() {
    proxy?.exposed?.resize();
  }
}
