import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { cx } from "./primitives";

type Props = {
  src: StaticImageData;
  /** Width the photo really gets on screen, for the srcset Next.js builds. */
  sizes: string;
  /**
   * How the frame is placed. Keep it out of `className`: Tailwind emits `.relative` after `.absolute`,
   * so a frame carrying both ends up relative — and a `fill` photo in it collapses to nothing.
   */
  position?: "relative" | "absolute";
  /** Classes for the frame: size, radius, border, insets. */
  className?: string;
  /** Classes for the image itself — e.g. a different `object-position`. */
  imgClassName?: string;
  /** How much the photo is held back in dark mode. Pass a lighter value when faces must stay readable. */
  dim?: string;
  /** Overlay on top of the photo: a scrim, a gradient, a badge. */
  children?: ReactNode;
  priority?: boolean;
};

/**
 * A decorative section photo. Always `alt=""` and `aria-hidden`: every photo on this page is mood,
 * never information, so screen readers skip it and nothing is lost. In dark mode photos are dimmed
 * a little, so they sit in the page instead of glowing out of it.
 */
export function Photo({ src, sizes, position = "relative", className, imgClassName, children, priority, dim = "dark:brightness-[0.72] dark:saturate-[0.85]" }: Props) {
  return (
    <div aria-hidden className={cx(position, "overflow-hidden", className)}>
      <Image
        src={src}
        alt=""
        fill
        sizes={sizes}
        priority={priority}
        placeholder="blur"
        className={cx("object-cover", dim, imgClassName)}
      />
      {children}
    </div>
  );
}
