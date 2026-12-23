/** Round site logo as WebP: 96 / 160 / 224 px files (6–18 KB) built by scripts/build-web-images.mjs. */
const LOGO_WIDTHS = [96, 160, 224] as const;

/** `src`, `srcSet` and size attributes for the logo; `sizes` is the CSS width it is shown at. */
export const brandLogoProps = (sizes: string) =>
  ({
    src: "/logo-round-160.webp",
    srcSet: LOGO_WIDTHS.map((width) => `/logo-round-${width}.webp ${width}w`).join(", "),
    sizes,
    width: 160,
    height: 160,
  }) as const;
