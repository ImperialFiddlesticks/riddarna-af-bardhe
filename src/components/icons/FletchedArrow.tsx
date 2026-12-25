type FletchedArrowProps = {
  className?: string;
  /** Width in px; the height is half of it */
  size?: number;
};

/** Medieval arrow with fletching and a broadhead, pointing right. */
export function FletchedArrow({ className, size = 34 }: FletchedArrowProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size / 2}
      viewBox="0 0 32 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* shaft */}
      <path d="M5 8h20" />
      {/* fletching */}
      <path d="M2 4.5 6 8 2 11.5M5 4.5 9 8 5 11.5" />
      {/* broadhead */}
      <path d="M24.5 4.5 30.5 8l-6 3.5L26 8Z" fill="currentColor" />
    </svg>
  );
}
