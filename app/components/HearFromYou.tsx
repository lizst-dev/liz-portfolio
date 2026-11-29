import { btnPrimary, btnSecondary, EMAIL, RESUME } from "./ui";

/** The invitation to get in touch: at the foot of the About page, and in the home page's footer. */
export function HearFromYou({ className = "" }: { className?: string }) {
  return (
    <section aria-labelledby="shy-h" className={`max-w-[680px] ${className}`}>
      <h2 id="shy-h" className="mb-4 font-heading font-extrabold text-h2">
        I&apos;d love to hear from you!
      </h2>
      <p className="mb-6">
        I’m currently looking for a full-time UX or product design role, especially in systems design, health and wellness, or B2C. If you think I’d be a good fit for your team, please reach out!
      </p>
      <div className="flex flex-wrap gap-4">
        <a href={`mailto:${EMAIL}`} className={btnPrimary}>
          Get in touch
        </a>
        <a href={RESUME} target="_blank" rel="noopener noreferrer" className={btnSecondary}>
          Resume
        </a>
      </div>
    </section>
  );
}
