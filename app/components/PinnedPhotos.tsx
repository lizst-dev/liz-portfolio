"use client";

import Image from "next/image";
import { AirplanePin, BlueberryPin, FlagPin, FlowerPin, HeartPin, PlantPin } from "./PushPins";

/**
 * Polaroids pinned in a loose, overlapping collage. Hovering one (or tabbing to it) brings it to the front,
 * straightens it and writes its caption in the white strip underneath. They aren't clickable.
 *
 * Positions are measured on a board 400 wide and `BOARD_H` tall, and scale with the column.
 */
const BOARD_H = 985;

const photos = [
  {
    file: "portrait", w: 622, h: 900, x: 4, y: 14, size: 216, tilt: -3, Pin: HeartPin,
    caption: "Hi! This is me :)",
    alt: "Liz smiling over one shoulder in a burgundy top, with sunlit trees behind",
  },
  {
    file: "blueberries", w: 675, h: 900, x: 194, y: 78, size: 200, tilt: 4, Pin: BlueberryPin,
    caption: "I am such a big fan of blueberry picking",
    alt: "Liz holding up a bucket full of blueberries beside a tall blueberry bush",
  },
  {
    file: "glacier", w: 675, h: 900, x: 10, y: 342, size: 204, tilt: 2.5, Pin: FlowerPin,
    caption: "Glacier National Park",
    alt: "Liz standing on a rock at the edge of a clear mountain lake below snow-streaked peaks",
  },
  {
    file: "edinburgh", w: 675, h: 900, x: 198, y: 376, size: 196, tilt: -3.5, Pin: AirplanePin,
    caption: "Edinburgh, Scotland, one of my favorite trips",
    alt: "A curving cobblestone street in Edinburgh with stone buildings, colorful shopfronts and a church spire",
  },
  {
    file: "olympic-rings", w: 900, h: 675, x: 4, y: 640, size: 262, tilt: -2, Pin: FlagPin,
    caption: "I still can’t believe I went to the Olympics in Italy???",
    alt: "Liz in a USA hat posing inside the Olympic rings, with a snowy mountain village behind",
  },
  {
    file: "reading-corner", w: 670, h: 900, x: 204, y: 684, size: 190, tilt: 3.5, Pin: PlantPin,
    caption: "My pup in our little plant and reading corner",
    alt: "A white dog asleep on a round bed beside a full bookshelf and a stand of houseplants",
  },
];

export function PinnedPhotos({ className = "" }: { className?: string }) {
  return (
    <ul
      aria-label="Photos"
      className={`@container relative isolate w-full max-w-[400px] ${className}`}
      style={{ aspectRatio: `400 / ${BOARD_H}` }}
    >
      {photos.map((p) => (
        <li
          key={p.file}
          className="group absolute rotate-(--tilt) transition-[rotate,scale] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:z-10 hover:rotate-0 hover:scale-[1.08] focus-within:z-10 focus-within:rotate-0 focus-within:scale-[1.08] motion-reduce:transition-none"
          style={{ left: `${p.x / 4}%`, top: `${(p.y / BOARD_H) * 100}%`, width: `${p.size / 4}%`, "--tilt": `${p.tilt}deg` } as React.CSSProperties}
        >
          <figure
            tabIndex={0}
            // Reachable by keyboard for its caption, but a click does nothing: no focus, so it doesn't stay lifted
            onMouseDown={(e) => e.preventDefault()}
            className={`border border-line bg-white p-[2cqw] pb-0 shadow-[0_2px_4px_rgb(3_40_64/0.10),0_8px_18px_rgb(3_40_64/0.12)] transition-shadow duration-300 group-hover:shadow-[0_4px_8px_rgb(3_40_64/0.12),0_18px_34px_rgb(3_40_64/0.22)]`}
          >
            <p.Pin />
            <Image
              src={`/images/about/${p.file}.jpg`}
              alt={p.alt}
              width={p.w}
              height={p.h}
              quality={90}
              sizes="300px"
              draggable={false}
              className="h-auto w-full select-none"
            />
            <figcaption className="flex h-[15cqw] cursor-default items-center justify-center text-balance px-1 text-center text-[clamp(12px,3.5cqw,14px)] font-bold leading-[1.15] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
              {p.caption}
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
