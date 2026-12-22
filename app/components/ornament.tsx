export function Ornament({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`flex items-center justify-center gap-4 text-beige ${className}`}
    >
      <span className="h-px w-16 bg-linear-to-r from-transparent to-beige/60" />
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 22V4" />
        <path d="M12 9C9 9 7 7.2 7 4.5C10 4.5 12 6.3 12 9Z" />
        <path d="M12 15C9 15 7 13.2 7 10.5C10 10.5 12 12.3 12 15Z" />
        <path d="M12 12C15 12 17 10.2 17 7.5C14 7.5 12 9.3 12 12Z" />
        <path d="M12 18C15 18 17 16.2 17 13.5C14 13.5 12 15.3 12 18Z" />
      </svg>
      <span className="h-px w-16 bg-linear-to-l from-transparent to-beige/60" />
    </div>
  );
}
