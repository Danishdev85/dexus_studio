import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HiOutlineChevronLeft,
  HiOutlineChevronRight,
} from "react-icons/hi";
import { FaStar } from "react-icons/fa";

/* SAMPLE REVIEWS — replace with real client quotes before treating them as final. */

const reviews = [
  {
    quote:
      "Dexus built our boutique's website and now customers order online every day. The whole process was simple and the team explained everything clearly.",
    name: "Fatima Malik",
    business: "Malik Boutique",
    city: "Lahore",
  },
  {
    quote:
      "Our clinic's booking system saves my staff hours every week. Patients book online and we just see the schedule.",
    name: "Dr. Ahmed Raza",
    business: "Raza Dental Care",
    city: "Multan",
  },
  {
    quote:
      "The AI agent replies to our customers even at night. It feels like having an extra team member who never sleeps.",
    name: "Usman Khan",
    business: "Khan Electronics",
    city: "Karachi",
  },
  {
    quote:
      "They rebuilt our store's website and made it fast and easy to use. Our customers noticed the difference right away.",
    name: "Ayesha Siddiqui",
    business: "Siddiqui Fabrics",
    city: "Faisalabad",
  },
  {
    quote:
      "Our restaurant's online menu and table booking brought in customers from outside our area. People find us on Google now.",
    name: "Bilal Hussain",
    business: "Hussain BBQ & Restaurant",
    city: "Rawalpindi",
  },
  {
    quote:
      "Dexus made our school's website with online admissions. Parents apply from home and we handle everything from one dashboard.",
    name: "Sana Mir",
    business: "Mir Grammar School",
    city: "Lahore",
  },
  {
    quote:
      "We sell fabric wholesale and our new website shows the full catalogue with prices. Buyers from other cities contact us directly now.",
    name: "Omar Farooq",
    business: "Farooq Textiles",
    city: "Faisalabad",
  },
  {
    quote:
      "The online store they built for our pharmacy is simple for our older customers to use. Orders come in clearly with all the details.",
    name: "Hira Shahid",
    business: "Shahid Medical Store",
    city: "Multan",
  },
];

export default function Reviews() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % reviews.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [paused]);

  const goTo = (next) => {
    setIndex(((next % reviews.length) + reviews.length) % reviews.length);
  };

  const review = reviews[index];

  return (
    <section className="relative overflow-hidden bg-[#FAF9FE] py-28">
      <div className="absolute left-1/2 top-0 h-[300px] w-[500px] -translate-x-1/2 rounded-full bg-[#7F77DD]/15 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#7F77DD]">
            Client Reviews
          </p>

          <h2 className="mt-5 text-4xl font-bold text-[#3C3489] md:text-5xl">
            Loved by Businesses
            <span className="block bg-gradient-to-r from-[#7F77DD] via-[#D4537E] to-[#EF9F27] bg-clip-text text-transparent">
              Across Pakistan
            </span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="relative mx-auto mt-16 max-w-3xl rounded-[36px] border border-white bg-white/80 p-8 shadow-2xl backdrop-blur-xl sm:p-12"
        >
          <div className="pointer-events-none absolute inset-0 rounded-[36px] bg-gradient-to-br from-[#7F77DD]/5 via-transparent to-[#D4537E]/5" />

          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4 }}
                className="text-center"
              >
                <div className="flex items-center justify-center gap-1">
                  {[...Array(5)].map((_, star) => (
                    <FaStar key={star} size={20} className="text-[#EF9F27]" />
                  ))}
                </div>

                <p className="mt-8 text-lg leading-9 text-gray-600 sm:text-xl sm:leading-10">
                  &ldquo;{review.quote}&rdquo;
                </p>

                <p className="mt-8 text-xl font-bold text-[#3C3489]">
                  {review.name}
                </p>

                <p className="mt-1 font-medium text-[#D4537E]">
                  {review.business} &middot; {review.city}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-10 flex items-center justify-center gap-6">
              <button
                type="button"
                onClick={() => goTo(index - 1)}
                aria-label="Previous review"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#3C3489]/10 bg-white text-[#3C3489] shadow-lg transition hover:border-[#7F77DD] hover:text-[#7F77DD]"
              >
                <HiOutlineChevronLeft size={20} />
              </button>

              <div className="flex items-center gap-2">
                {reviews.map((_, dot) => (
                  <button
                    key={dot}
                    type="button"
                    onClick={() => goTo(dot)}
                    aria-label={`Go to review ${dot + 1}`}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      dot === index
                        ? "w-8 bg-gradient-to-r from-[#7F77DD] to-[#D4537E]"
                        : "w-2.5 bg-[#3C3489]/20 hover:bg-[#7F77DD]/50"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => goTo(index + 1)}
                aria-label="Next review"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#3C3489]/10 bg-white text-[#3C3489] shadow-lg transition hover:border-[#7F77DD] hover:text-[#7F77DD]"
              >
                <HiOutlineChevronRight size={20} />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
