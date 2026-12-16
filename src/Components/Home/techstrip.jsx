/* Dark marquee band listing the technologies Dexus Studios builds with.
   The list is duplicated so the loop is seamless; it pauses on hover. */

const stack = [
  "React",
  "Next.js",
  "Node.js",
  "Express",
  "Tailwind CSS",
  "MySQL",
  "Python",
  "Firebase",
  "Gemini AI",
];

export default function TechStrip() {
  return (
    <section
      className="relative overflow-hidden bg-[#090714] py-6"
      aria-label="Technologies we use"
    >
      <div className="flex w-max animate-tech-marquee items-center gap-10 hover:[animation-play-state:paused]">
        {[...stack, ...stack].map((tech, index) => (
          <span
            key={index}
            className="flex items-center gap-10 whitespace-nowrap text-sm font-semibold uppercase tracking-[0.25em] text-white/70"
          >
            {tech}
            <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#7F77DD] to-[#D4537E]" />
          </span>
        ))}
      </div>
    </section>
  );
}
