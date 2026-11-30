import Image from "next/image";

/**
 * The stickers that hold up the photos on the About page and the home page's About section: the owner's colored pencil
 * drawings, cut out like the home page stickers with a white die-cut edge and a soft shadow. Every file is the same size,
 * with each drawing scaled to the same visual weight, so they look alike however they are shaped.
 */
function Pin({ file, tilt, className = "w-[16cqw]" }: { file: string; tilt: number; className?: string }) {
  return (
    <Image
      src={`/images/pins/${file}.png`}
      alt=""
      width={168}
      height={168}
      unoptimized
      draggable={false}
      style={{ rotate: `${tilt}deg` }}
      className={`pointer-events-none absolute left-1/2 top-0 z-10 h-auto max-w-none -translate-x-1/2 -translate-y-[55%] select-none [filter:drop-shadow(0_1px_1px_rgb(3_40_64/0.28))_drop-shadow(0_5px_7px_rgb(3_40_64/0.18))] ${className}`}
    />
  );
}

/** `className` sets the width; by default it follows the width of the container around the photos. `tilt` is in degrees. */
type Props = { className?: string; tilt?: number };

// The heart was drawn leaning 24 degrees, and the extra 3 undoes the lean of the About page photo it sits on
export const HeartPin = (p: Props) => <Pin file="heart" tilt={27} {...p} />;
export const BlueberryPin = (p: Props) => <Pin file="blueberry" tilt={7} {...p} />;
export const FlowerPin = (p: Props) => <Pin file="flower" tilt={-6} {...p} />;
export const AirplanePin = (p: Props) => <Pin file="airplane" tilt={5} {...p} />;
export const FlagPin = (p: Props) => <Pin file="flag" tilt={-5} {...p} />;
export const PlantPin = (p: Props) => <Pin file="plant" tilt={6} {...p} />;
