/** The logo: a coil of steel and the strip that leaves it. */
export function Mark({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        d="M1.5 27.2H18.4A11.7 11.7 0 1 0 6.7 15.5"
        stroke="currentColor"
        strokeWidth="4.4"
        strokeLinecap="square"
      />
      <circle cx="18.4" cy="15.5" r="4.1" fill="currentColor" />
    </svg>
  );
}
