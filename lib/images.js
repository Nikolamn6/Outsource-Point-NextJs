// Image helpers for responsive <img srcset>.

// Unsplash CDN resizes on the fly via the `w=` query parameter, so phones can
// download a 400/800 px version instead of the full-size image.
export const unsplashSrcSet = (url, widths = [400, 800, 1200]) =>
  widths.map((w) => `${url.replace(/([?&])w=\d+/, `$1w=${w}`)} ${w}w`).join(', ');
