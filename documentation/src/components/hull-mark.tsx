type HullMarkProps = {
  className?: string;
};

export function HullMark({ className }: HullMarkProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 36 36"
    >
      <path
        d="M7 6v12.2c0 4.9 4.2 8.5 11 11.3 6.8-2.8 11-6.4 11-11.3V6"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3.25"
      />
      <path
        d="M7.5 15.5h21"
        stroke="#B9472B"
        strokeLinecap="round"
        strokeWidth="3.25"
      />
    </svg>
  );
}
