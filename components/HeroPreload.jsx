// Starts downloading the header background right away (it is the largest
// element on every page = LCP): the phone crop below 768px, the full image above.
// React hoists these <link> tags into <head>.
const HeroPreload = () => (
  <>
    <link
      rel="preload"
      as="image"
      href="/hero-mobile.webp"
      type="image/webp"
      media="(max-width: 767px)"
      fetchPriority="high"
    />
    <link
      rel="preload"
      as="image"
      href="/hero.webp"
      type="image/webp"
      media="(min-width: 768px)"
      fetchPriority="high"
    />
  </>
);

export default HeroPreload;
