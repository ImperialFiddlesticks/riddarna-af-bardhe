import { Link } from "@tanstack/react-router";
import { FletchedArrow } from "./icons/FletchedArrow";

type ButtonProps = {
  readonly variant?:
    | "primary"
    | "secondary"
    | "secondary-dark"
    | "cta"
    | "cta-light"
    | "outline-light";
  readonly children: React.ReactNode;
  readonly className?: string;
  readonly href?: string;
  readonly to?: string;
  /** Section id on the target page, e.g. "medlemskap" (only with `to`) */
  readonly hash?: string;
  /** Show the sliding arrow on cta / cta-light (default true) */
  readonly arrow?: boolean;
  readonly target?: string;
  readonly rel?: string;
  readonly onClick?: () => void;
  readonly type?: "button" | "submit" | "reset";
};

const variantClasses = {
  primary:
    "bg-navy w-48 text-text-muted py-3 border border-navy hover:bg-navy/85 hover:scale-105 transition-transform cursor-pointer",
  secondary:
    "bg-transparent text-text-muted border border-text-muted hover:bg-navy/25 hover:scale-105 transition-transform cursor-pointer",
  "secondary-dark":
    "bg-transparent text-dark border border-dark hover:bg-navy/10 hover:scale-105 transition-transform cursor-pointer",
  // Main call-to-action styles; see .btn-cta* in index.css
  cta: "btn-cta btn-cta-dark",
  "cta-light": "btn-cta btn-cta-silver",
  "outline-light": "btn-cta btn-outline-light",
};

// The main call-to-action variants get a sliding arrow icon
const variantsWithArrow = new Set(["cta", "cta-light"]);

const baseClasses =
  "inline-block px-5 py-2 rounded-full text-sm font-semibold text-center";

export function Button({
  variant = "primary",
  children,
  className = "",
  href,
  to,
  hash,
  arrow = true,
  ...props
}: ButtonProps) {
  const isCta = variant.startsWith("cta") || variant === "outline-light";
  const classes = `${isCta ? "" : baseClasses} ${variantClasses[variant]} ${className}`;
  const content =
    arrow && variantsWithArrow.has(variant) ? (
      <>
        <span>{children}</span>
        <FletchedArrow className="btn-cta-arrow" />
      </>
    ) : (
      children
    );

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    );
  }

  if (to) {
    return (
      <Link to={to} hash={hash} className={classes} onClick={props.onClick}>
        {content}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {content}
    </button>
  );
}
