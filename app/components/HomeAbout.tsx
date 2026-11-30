import Image from "next/image";
import Link from "next/link";
import { FlagPin, HeartPin } from "./PushPins";
import { btnSecondary } from "./ui";

const PHOTOS = {
  portrait: { src: "/images/about/portrait.jpg", width: 622, height: 900, alt: "Liz smiling over one shoulder in a burgundy top, with sunlit trees behind" },
  olympics: { src: "/images/about/olympic-rings.jpg", width: 900, height: 675, alt: "Liz in a USA hat posing inside the Olympic rings, with a snowy mountain village behind" },
};

/** A pinned polaroid. `className` sets its width, place and tilt; `crop` sets the shape of the picture. */
function Polaroid({ photo, pin: Pin, pinTilt, className, crop }: { photo: (typeof PHOTOS)["portrait"]; pin: typeof HeartPin; pinTilt?: number; className: string; crop: string }) {
  return (
    // The padding is sized from the width of this container
    <div className={`@container ${className}`}>
      <figure className="relative border border-line bg-white p-[3cqw] pb-[12cqw] shadow-[0_2px_4px_rgb(3_40_64/0.10),0_8px_18px_rgb(3_40_64/0.12)]">
        {/* One size for both, however wide their photos are */}
        <Pin className="w-12 sm:w-16" {...(pinTilt !== undefined && { tilt: pinTilt })} />
        <Image {...photo} alt={photo.alt} quality={90} sizes="300px" draggable={false} className={`h-auto w-full select-none object-cover ${crop}`} />
      </figure>
    </div>
  );
}

/** The home page's About section: two overlapping pinned photos, with the words straight on the graph paper. */
export function HomeAbout() {
  return (
    <section id="about" aria-labelledby="about-h" className="border-t border-line">
      <div className="mx-auto flex max-w-page flex-col items-center gap-10 px-6 pb-14 pt-14 lg:flex-row lg:gap-16">
        <div className="flex items-start justify-center lg:shrink-0">
          <Polaroid photo={PHOTOS.portrait} pin={HeartPin} pinTilt={30} crop="aspect-[4/5]" className="w-[150px] -rotate-6 sm:w-[220px]" />
          {/* Lower than the portrait, so it overlaps only a shoulder */}
          <Polaroid photo={PHOTOS.olympics} pin={FlagPin} crop="aspect-[4/3]" className="z-10 -ml-6 mt-24 w-[200px] rotate-6 sm:mt-32 sm:w-[280px]" />
        </div>
        <div>
          <h2 id="about-h" className="mb-5 font-heading text-h2 font-extrabold">
            About
          </h2>
          <p className="mb-6 text-[22px] font-semibold leading-[1.45]">
            I&apos;m a Holistic UX &amp; Product Designer, graduating with a master&apos;s in Human-Centered Design and Engineering from the University of Washington in 2027. I&apos;m drawn to work that balances technical complexity with human need and fun!
          </p>
          <Link href="/about" className={btnSecondary}>
            Learn more
          </Link>
        </div>
      </div>
    </section>
  );
}
