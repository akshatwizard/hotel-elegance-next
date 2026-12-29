// The home banner video uploaded in the admin is long and heavy (97 MB). These
// are short, compressed loops cut from it, served with the website itself.
// If a different video is uploaded in the admin, that one is used instead.
const COMPRESSED = {
  "TheEleganceBannerVideo.mp4": {
    desktop: "/assets/video/hotel-banner.mp4",
    mobile: "/assets/video/hotel-banner-mobile.mp4",
  },
};

// Still image shown until the video starts (first frame of the loop).
const POSTER = {
  poster: "/assets/video/hotel-banner-poster.webp",
  posterMobile: "/assets/video/hotel-banner-poster-mobile.webp",
};

export function resolveBannerVideo(url) {
  const fileName = (url || "TheEleganceBannerVideo.mp4").split("?")[0].split("/").pop();
  return { ...(COMPRESSED[fileName] || { desktop: url }), ...POSTER };
}
