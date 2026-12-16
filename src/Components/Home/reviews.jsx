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
  {
    quote:
      "Our gym's website shows class timings and membership plans clearly. New members sign up online before they even visit.",
    name: "Ahmed Sheikh",
    business: "IronFit Gym",
    city: "Karachi",
  },
  {
    quote:
      "Customers order cakes through our website now. The order form keeps everything organised for us.",
    name: "Mahnoor Aslam",
    business: "Sweet Crumbs Bakery",
    city: "Islamabad",
  },
  {
    quote:
      "Our travel website lists tour packages with photos and details. Customers ask about trips we never advertised before.",
    name: "Hassan Ali",
    business: "Safar Travels",
    city: "Lahore",
  },
  {
    quote:
      "Property listings with photos and filters made our work easier. Buyers shortlist homes before calling us.",
    name: "Zainab Qureshi",
    business: "Prime Property",
    city: "Karachi",
  },
  {
    quote:
      "Clients book appointments online and we see the full day's schedule in the morning. It runs smoothly.",
    name: "Ayesha Khan",
    business: "Glamour Salon",
    city: "Islamabad",
  },
  {
    quote:
      "Patients book appointments from their phones. The reminders mean fewer missed visits for us.",
    name: "Dr. Sara Ahmed",
    business: "City Care Clinic",
    city: "Faisalabad",
  },
  {
    quote:
      "Our menu and online ordering brought us customers from nearby areas who had never heard of us.",
    name: "Mohammad Imran",
    business: "Lazeez Dastarkhwan",
    city: "Multan",
  },
  {
    quote:
      "Customers send their prescriptions through the website and we prepare the order. It saves time for everyone.",
    name: "Noman Akhtar",
    business: "Sehat Pharmacy",
    city: "Rawalpindi",
  },
  {
    quote:
      "Our shop's website lists mobiles and accessories with prices. Customers come in already knowing what they want.",
    name: "Kamran Yousuf",
    business: "TechZone",
    city: "Gujranwala",
  },
  {
    quote:
      "Buyers from other cities view our fabric catalogue online and contact us directly. It opened a new market for us.",
    name: "Abdul Basit",
    business: "Noor Textile Mills",
    city: "Sialkot",
  },
  {
    quote:
      "Our boutique's online catalogue shows every new collection. Customers from other cities order without visiting.",
    name: "Kiran Fatima",
    business: "Libaas Boutique",
    city: "Hyderabad",
  },
  {
    quote:
      "Parents read about admissions and fees on our website and call with clear questions. It saves our office a lot of time.",
    name: "Tariq Mehmood",
    business: "The Knowledge School",
    city: "Peshawar",
  },
  {
    quote:
      "Members check class schedules and trainer profiles on the website. It looks professional and people trust it.",
    name: "Ali Raza",
    business: "PowerHouse Fitness",
    city: "Lahore",
  },
  {
    quote:
      "Our bakery takes cake orders online with delivery details. Everything is written down, so nothing gets mixed up.",
    name: "Rabia Anwar",
    business: "Fresh Bakes",
    city: "Multan",
  },
  {
    quote:
      "Our Umrah and tour packages are listed clearly with prices. Customers message us already decided.",
    name: "Farhan Siddiqui",
    business: "Umeed Travel & Tours",
    city: "Karachi",
  },
  {
    quote:
      "Our listings show houses with photos, location and features. Serious buyers call us, not time-wasters.",
    name: "Waqas Ahmed",
    business: "Shandar Properties",
    city: "Islamabad",
  },
  {
    quote:
      "Brides book trial appointments online and choose services in advance. The salon runs on a proper schedule now.",
    name: "Nadia Hussain",
    business: "Style Studio",
    city: "Faisalabad",
  },
  {
    quote:
      "Our clinic website explains our services and timings clearly. Patients arrive knowing what to expect.",
    name: "Dr. Bilal Ahmed",
    business: "Al-Shifa Medical Centre",
    city: "Peshawar",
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

              <span className="text-sm font-semibold text-[#3C3489]">
                {index + 1} / {reviews.length}
              </span>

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
