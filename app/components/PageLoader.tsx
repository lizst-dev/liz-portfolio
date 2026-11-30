import Image from "next/image";

/** Where each floating star sits around the girl (percent of her box), its size in px, color and timing in seconds. */
const STARS = [
  { x: -8, y: 18, size: 26, color: "#f87666", delay: 0 },
  { x: 4, y: -6, size: 16, color: "#8fbfe0", delay: 0.7 },
  { x: 46, y: -16, size: 20, color: "#f2b63d", delay: 1.4 },
  { x: 104, y: 4, size: 28, color: "#8fbfe0", delay: 0.35 },
  { x: 98, y: 48, size: 18, color: "#f87666", delay: 1.05 },
  { x: -14, y: 66, size: 15, color: "#f2b63d", delay: 1.75 },
  { x: 108, y: 82, size: 14, color: "#f2b63d", delay: 0.2 },
];

/**
 * The daydreaming girl with stars floating around her, over the page while the next one loads. It is always in the
 * page, hidden; instrumentation-client.ts shows it (see .page-loader in globals.css) when a page is slow to arrive.
 * Add ?loader to any address to hold it on screen and look at it.
 */
export function PageLoader() {
  return (
    <div role="status" className="page-loader fixed inset-0 z-[300] flex flex-col items-center justify-center bg-page">
      <div aria-hidden="true" className="relative">
        {/* Fetched ahead of time, so she is ready the moment she is needed */}
        <Image src="/images/characters/daydreaming-sketch.png" alt="" width={461} height={505} unoptimized loading="eager" fetchPriority="low" className="loader-girl h-[190px] w-auto sm:h-[230px]" />
        {STARS.map((s) => (
          <svg
            key={`${s.x} ${s.y}`}
            viewBox="0 0 24 24"
            className="loader-star absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.size, height: s.size, animationDelay: `-${s.delay}s` }}
            fill={s.color}
            stroke={s.color}
            strokeWidth="1.5"
            strokeLinejoin="round"
          >
            <path d="M12 1.5c1.2 5.8 4.7 9.3 10.5 10.5-5.8 1.2-9.3 4.7-10.5 10.5C10.8 16.7 7.3 13.2 1.5 12 7.3 10.8 10.8 7.3 12 1.5z" />
          </svg>
        ))}
      </div>
      <p className="mt-6 text-[17px] font-bold text-deep">Loading…</p>
    </div>
  );
}
