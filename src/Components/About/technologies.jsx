import { motion } from "framer-motion";
import {
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiJavascript,
  SiExpress,
  SiTailwindcss,
  SiFirebase,
  SiPython,
  SiMysql,
  SiPostgresql,
  SiMongodb,
  SiGoogle,
} from "react-icons/si";
import logo from "../../assets/images/circle-logo-dexus.webp";

/* One source of truth: rings carry their planets, the legend reads the
   same list, so the system and the grid can never disagree. Angles are in
   degrees around the ring (0 = right, 90 = bottom). */
const rings = [
  {
    size: "48%",
    duration: "24",
    planets: [
      { name: "React", Icon: SiReact, gradient: "from-[#7F77DD] to-[#D4537E]", angle: 15, use: "Interfaces and interactive UI" },
      { name: "Next.js", Icon: SiNextdotjs, gradient: "from-[#3C3489] to-[#7F77DD]", angle: 105, use: "Full-stack web apps" },
      { name: "Node.js", Icon: SiNodedotjs, gradient: "from-[#D4537E] to-[#EF9F27]", angle: 195, use: "Servers and APIs" },
      { name: "JavaScript", Icon: SiJavascript, gradient: "from-[#7F77DD] to-[#D4537E]", angle: 285, use: "The language underneath it all" },
    ],
  },
  {
    size: "72%",
    duration: "36",
    planets: [
      { name: "Express", Icon: SiExpress, gradient: "from-[#3C3489] to-[#7F77DD]", angle: 60, use: "Backend APIs" },
      { name: "Tailwind CSS", Icon: SiTailwindcss, gradient: "from-[#7F77DD] to-[#D4537E]", angle: 150, use: "Fast, clean styling" },
      { name: "Firebase", Icon: SiFirebase, gradient: "from-[#D4537E] to-[#EF9F27]", angle: 240, use: "Auth and live data" },
      { name: "Python", Icon: SiPython, gradient: "from-[#3C3489] to-[#7F77DD]", angle: 330, use: "Scraping and automation" },
    ],
  },
  {
    size: "96%",
    duration: "48",
    planets: [
      { name: "MySQL", Icon: SiMysql, gradient: "from-[#7F77DD] to-[#D4537E]", angle: 0, use: "Our main database" },
      { name: "PostgreSQL", Icon: SiPostgresql, gradient: "from-[#3C3489] to-[#7F77DD]", angle: 90, use: "Advanced data work" },
      { name: "MongoDB", Icon: SiMongodb, gradient: "from-[#D4537E] to-[#EF9F27]", angle: 180, use: "Flexible document data" },
      { name: "Gemini AI", Icon: SiGoogle, gradient: "from-[#7F77DD] to-[#D4537E]", angle: 270, use: "AI features and agents" },
    ],
  },
];

const stack = rings.flatMap((ring) => ring.planets);

/* Tiny static stars scattered across the dark sky. */
const stars = [
  { left: "8%", top: "14%" },
  { left: "18%", top: "72%" },
  { left: "26%", top: "30%" },
  { left: "78%", top: "12%" },
  { left: "88%", top: "38%" },
  { left: "70%", top: "82%" },
  { left: "92%", top: "70%" },
  { left: "4%", top: "48%" },
  { left: "46%", top: "6%" },
  { left: "58%", top: "90%" },
];

export default function Technologies() {
  return (
    <section className="relative overflow-hidden bg-[#090714] py-24">

      {/* Background Glows */}
      <div className="absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-[#7F77DD]/15 blur-[140px]" />
      <div className="absolute -bottom-32 right-1/4 h-96 w-96 rounded-full bg-[#D4537E]/15 blur-[140px]" />

      {/* Stars */}
      {stars.map((star, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="absolute h-1 w-1 rounded-full bg-white/40"
          style={{ left: star.left, top: star.top }}
        />
      ))}

      <div className="relative mx-auto max-w-7xl px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .6 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="uppercase tracking-[0.35em] text-sm font-semibold text-[#7F77DD]">
            Our Stack
          </span>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-white">
            Technologies
            <span className="block bg-gradient-to-r from-[#7F77DD] via-[#D4537E] to-[#EF9F27] bg-clip-text text-transparent">
              We Use
            </span>
          </h2>

          <p className="mt-6 text-gray-400 leading-8">
            Twelve tools, one orbit. Everything we build at Dexus Studios runs
            on this stack, from the interface you tap to the database behind it.
          </p>
        </motion.div>

        {/* Solar System */}
        <motion.div
          initial={{ opacity: 0, scale: .95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
          className="group relative mx-auto mt-16 aspect-square w-full max-w-[600px]"
        >

          {/* Orbit Rings + Planets */}
          {rings.map((ring) => (
            <div
              key={ring.duration}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
              style={{ width: ring.size, height: ring.size }}
            >
              {/* Ring */}
              <div className="absolute inset-0 rounded-full border border-white/10" />

              {/* Rotating layer */}
              <div className={`absolute inset-0 animate-orbit-${ring.duration} group-hover:[animation-play-state:paused]`}>
                {ring.planets.map((planet) => {
                  const radians = (planet.angle * Math.PI) / 180;
                  const x = 50 + 50 * Math.cos(radians);
                  const y = 50 + 50 * Math.sin(radians);
                  const Icon = planet.Icon;

                  return (
                    <div
                      key={planet.name}
                      className="absolute -translate-x-1/2 -translate-y-1/2"
                      style={{ left: `${x}%`, top: `${y}%` }}
                    >
                      {/* Counter-rotating planet, stays upright while orbiting */}
                      <div className={`group/planet relative flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br ${planet.gradient} text-white shadow-lg ring-1 ring-white/25 transition-transform duration-300 group-hover/planet:scale-110 sm:h-12 sm:w-12 lg:h-14 lg:w-14 animate-orbit-rev-${ring.duration} group-hover:[animation-play-state:paused]`}>
                        <Icon size={22} />

                        {/* Name label on hover */}
                        <span className="pointer-events-none absolute -top-9 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#3C3489] opacity-0 shadow-xl transition-opacity duration-200 group-hover/planet:opacity-100">
                          {planet.name}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Sun: the Dexus logo */}
          <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
            <div className="animate-sun-pulse">
              {/* Soft halo behind the sun: radial gradient fading to
                  transparent, so it reads as light — never as a solid ring */}
              <div className="absolute -inset-10 rounded-full bg-[radial-gradient(circle_at_center,rgba(212,83,126,0.55),rgba(127,119,221,0.28)_45%,transparent_70%)] opacity-70 blur-2xl" />

              {/* Thin gradient ring around the logo */}
              <div className="relative overflow-hidden rounded-full bg-gradient-to-br from-[#7F77DD] via-[#D4537E] to-[#EF9F27] p-[2px] shadow-2xl">
                <img
                  src={logo}
                  alt="Dexus Studios logo"
                  className="h-28 w-28 rounded-full bg-black object-cover sm:h-40 sm:w-40"
                />
              </div>
            </div>
          </div>

        </motion.div>

        <p className="mt-10 text-center text-sm text-gray-400">
          Hover to pause the orbits — every planet is a tool we use daily.
        </p>

        {/* Legend */}
        <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">

          {stack.map((tech, index) => {
            const Icon = tech.Icon;

            return (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: .5,
                  delay: index * .05,
                }}
                viewport={{ once: true }}
                whileHover={{ y: -6 }}
                className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur transition-colors duration-300 hover:border-[#7F77DD]/50"
              >
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${tech.gradient} text-white shadow-lg`}>
                  <Icon size={24} />
                </div>

                <h3 className="mt-4 font-bold text-white">
                  {tech.name}
                </h3>

                <p className="mt-1 text-sm leading-6 text-gray-400">
                  {tech.use}
                </p>
              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
}
