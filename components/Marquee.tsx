import { marqueeTokens } from "@/lib/content";

interface MarqueeProps {
  isInIframe: boolean;
}

function Track() {
  return (
    <div className="mono-label flex flex-none items-center gap-8 whitespace-nowrap pr-8 text-sm tracking-[0.16em] text-accent-lime">
      {marqueeTokens.map((token) => (
        <span key={token} className="flex items-center gap-8">
          {token}
          <span className="opacity-30">◆</span>
        </span>
      ))}
    </div>
  );
}

export default function Marquee({ isInIframe }: MarqueeProps) {
  if (isInIframe) return null;

  return (
    <div
      className="relative overflow-hidden border-y border-card-border bg-accent-lime/[0.04] py-5"
      aria-hidden="true"
    >
      <div className="flex w-max animate-marq">
        <Track />
        <Track />
      </div>
    </div>
  );
}
