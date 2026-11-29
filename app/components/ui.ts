export const EMAIL = "overbeekliz21@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/liz-stolnicki";
export const RESUME =
  "https://drive.google.com/file/d/1WTAm_59H0iy00Cv6AezFGSpuU0OEwf8D/view?usp=sharing";

// `glass` is the old name for the card surface; every card now uses the same one (see `surface` below).
export const glass = "rounded-card bg-card";

// Buttons: pills with a 1.5px navy outline, no shadow. Primary is filled navy, secondary is the outline alone.
export const btn =
  "site-btn inline-flex min-h-11 items-center justify-center rounded-full border-[1.5px] border-teal-deep px-6 font-body text-[16px] font-bold transition-[translate,scale,background-color] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5 active:translate-y-px active:scale-[0.97] active:duration-75";
export const btnPrimary = `${btn} bg-teal-deep text-white hover:border-deep hover:bg-deep`;
export const btnSecondary = `${btn} bg-transparent text-teal-deep hover:bg-sage/45`;

// Quiet filled tags (see .tag in globals.css).
export const pill = "tag";

// One card surface for every card on the home and About pages: a flat pale sage block with large rounded corners.
export const surface = "rounded-card bg-card";

/** One palette color per project status, each with text that passes WCAG AA on it. */
export const STATUS_TONE = {
  green: "bg-sage text-deep", // Shipped
  purple: "bg-accent text-white", // Research
  blue: "bg-coral text-deep", // Concept
} as const;
