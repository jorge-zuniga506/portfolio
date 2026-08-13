export default function Logo() {
  return (
    <span className="relative flex h-[34px] w-[34px] flex-none items-center justify-center overflow-hidden rounded-[10px] bg-accent-lime">
      <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true">
        <path
          d="M9 9h16l-16 16h16"
          stroke="#0A0A0B"
          strokeWidth="3"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <circle cx="25" cy="25" r="2.6" fill="#0A0A0B" />
      </svg>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-full w-2/5 animate-sheen bg-gradient-to-r from-transparent via-white/75 to-transparent"
      />
    </span>
  );
}
