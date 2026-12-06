/* eslint-disable @next/next/no-img-element */
import type { SVGProps } from "react";
import type { SimpleIcon } from "simple-icons";
import { cn } from "@/lib/utils";

type IconProps = SVGProps<SVGSVGElement>;

/** Brand colors this dark are invisible in dark mode, so they follow the text color instead. */
function isVeryDark(hex: string) {
  const n = parseInt(hex, 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 60;
}

/** Turn a simple-icons entry into an icon component in its brand color. */
export function brandIcon(icon: SimpleIcon) {
  const dark = isVeryDark(icon.hex);
  function BrandIcon({ className, ...props }: IconProps) {
    return (
      <svg
        role="img"
        viewBox="0 0 24 24"
        aria-label={icon.title}
        className={cn(dark && "fill-foreground", className)}
        fill={dark ? undefined : `#${icon.hex}`}
        {...props}
      >
        <path d={icon.path} />
      </svg>
    );
  }
  BrandIcon.displayName = `BrandIcon(${icon.title})`;
  return BrandIcon;
}

/** Icon from an image file in /public (for brands simple-icons doesn't ship). */
export function imageIcon(src: string, alt: string, invertInDark = false) {
  function ImageIcon({ className }: IconProps) {
    return (
      <img
        src={src}
        alt={alt}
        className={cn(className, invertInDark && "dark:brightness-0 dark:invert")}
      />
    );
  }
  ImageIcon.displayName = `ImageIcon(${alt})`;
  return ImageIcon;
}
