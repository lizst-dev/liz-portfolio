import { btnPrimary, btnSecondary, EMAIL, RESUME } from "./ui";

/** The invitation to get in touch, in the footer of the home and About pages. */
export function HearFromYou({ className = "" }: { className?: string }) {
  return (
    <section aria-labelledby="shy-h" className={`max-w-[680px] ${className}`}>
      <h2 id="shy-h" className="mb-4 font-heading font-extrabold text-h2">
        I&apos;d love to hear from you!
      </h2>
      <p className="mb-6">
        I’m a UX designer with 5 years of engineering experience, bringing systems thinking to complex problems, health and wellness, and consumer products. I’m available for full-time UX and product design opportunities and would love to connect!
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
