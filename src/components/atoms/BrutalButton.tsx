import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "accent" | "ink" | "paper" | "blueprint";
type Size = "sm" | "md" | "lg";

const VARIANTS: Record<Variant, string> = {
  accent: "bg-[var(--accent)] text-white",
  ink: "bg-[var(--ink)] text-[var(--paper)]",
  paper: "bg-[var(--surface)] text-[var(--ink)]",
  blueprint: "bg-[var(--blueprint)] text-white",
};

const SIZES: Record<Size, string> = {
  sm: "px-3.5 py-2 text-xs",
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3.5 text-sm sm:text-base",
};

const BASE =
  "brutal-interactive inline-flex items-center justify-center gap-2 font-mono font-bold uppercase tracking-wider cursor-pointer select-none";

type ButtonAsButton = ButtonHTMLAttributes<HTMLButtonElement> & {
  href?: undefined;
  variant?: Variant;
  size?: Size;
  children: ReactNode;
};

type ButtonAsLink = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  variant?: Variant;
  size?: Size;
  children: ReactNode;
};

export function BrutalButton({
  variant = "accent",
  size = "md",
  className = "",
  children,
  ...props
}: ButtonAsButton | ButtonAsLink) {
  const classes = `${BASE} ${VARIANTS[variant]} ${SIZES[size]} ${className}`.trim();

  if ("href" in props && props.href) {
    const { href, ...linkProps } = props;
    const isExternal =
      href.startsWith("http") ||
      href.startsWith("mailto:") ||
      href.startsWith("tel:") ||
      href.endsWith(".pdf");

    if (isExternal) {
      return (
        <a href={href} className={classes} {...linkProps}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...linkProps}>
        {children}
      </Link>
    );
  }

  const btnProps = props as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type={btnProps.type ?? "button"} className={classes} {...btnProps}>
      {children}
    </button>
  );
}
