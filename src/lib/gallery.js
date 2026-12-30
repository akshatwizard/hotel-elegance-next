// Full-screen photo viewer (Fancybox), downloaded only when a guest opens a photo.
const TOOLBAR = {
  display: {
    left: ["infobar"],
    middle: ["zoomIn", "zoomOut", "toggle1to1", "rotateCCW", "rotateCW", "flipX", "flipY"],
    right: ["slideshow", "download", "thumbs", "close"],
  },
};

export const GALLERY_OPTIONS = {
  Thumbs: { autoStart: true },
  Toolbar: TOOLBAR,
  Images: { zoom: true, zoomOpacity: "auto", click: "close", wheel: "slide" },
};

/**
 * Open links matching `selector` in the photo viewer. Call from an effect and
 * return the result as its clean-up.
 */
export function bindGallery(selector, options = GALLERY_OPTIONS) {
  let viewer = null;
  let loading = null;
  let stopped = false;

  const load = () => {
    loading ??= Promise.all([
      import("@fancyapps/ui"),
      import("@fancyapps/ui/dist/fancybox/fancybox.css"),
    ]).then(([{ Fancybox }]) => {
      if (stopped) return;
      Fancybox.bind(selector, options);
      viewer = Fancybox;
    });
    return loading;
  };

  const match = (event) => (event.target instanceof Element ? event.target.closest(selector) : null);

  // Start the download as the finger or mouse button goes down, before the click.
  const onPress = (event) => {
    if (match(event)) load().catch(() => { loading = null; });
  };

  const onClick = (event) => {
    const link = match(event);
    if (!link || viewer || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    load().then(
      () => { if (!stopped) link.click(); },
      () => { window.location.assign(link.href); } // viewer unavailable: open the photo itself
    );
  };

  document.addEventListener("pointerdown", onPress, true);
  document.addEventListener("click", onClick, true);
  return () => {
    stopped = true;
    document.removeEventListener("pointerdown", onPress, true);
    document.removeEventListener("click", onClick, true);
    if (viewer) {
      viewer.unbind(selector);
      viewer.close();
    }
  };
}
