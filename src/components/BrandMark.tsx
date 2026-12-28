interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = "h-7 w-7" }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 2.5L27.69 9.25V22.75L16 29.5L4.31 22.75V9.25L16 2.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="M16 8.5L22.5 12.25V19.75L16 23.5L9.5 19.75V12.25L16 8.5Z"
        fill="#E6951A"
      />
      <circle cx="16" cy="16" r="2.25" fill="#17130E" />
    </svg>
  );
}
