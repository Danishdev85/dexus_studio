import { motion } from "framer-motion";
import {
  HiOutlineLightningBolt,
  HiOutlineTranslate,
  HiOutlineCheckCircle,
  HiOutlineGlobeAlt,
} from "react-icons/hi";

const speedFeatures = [
  "Image compression",
  "Code cleanup",
  "Faster loading pages",
  "Core Web Vitals improvements",
  "Mobile speed first",
  "Caching set up properly",
];

const languageFeatures = [
  "Urdu content that reads naturally",
  "Right-to-left layout for Urdu pages",
  "Language switcher on every page",
  "Roman Urdu option",
  "Same design in both languages",
  "Urdu fonts that look clean",
];

export default function SpeedMultilingual() {
  return (
    <section className="relative overflow-hidden bg-[#FAF9FE] py-20 sm:py-24 lg:py-32">

      {/* Background */}

      <div className="absolute inset-0">

        <div className="absolute -top-40 -left-40 h-[600px] w-[600px] rounded-full bg-[#7F77DD]/10 blur-[170px]" />

        <div className="absolute -bottom-40 -right-40 h-[650px] w-[650px] rounded-full bg-[#D4537E]/10 blur-[180px]" />

        <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#EF9F27]/5 blur-[120px]" />

        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(#3C3489 1px, transparent 1px), linear-gradient(90deg,#3C3489 1px, transparent 1px)",
            backgroundSize: "70px 70px",
          }}
        />

      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-5 sm:px-6 lg:grid-cols-2 lg:gap-20">

        {/* LEFT SIDE */}

        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >

          <span className="text-sm font-semibold uppercase tracking-[0.35em] text-[#7F77DD]">

            Speed & Multilingual Websites

          </span>

          <h2 className="mt-6 text-4xl font-bold leading-tight text-[#3C3489] sm:text-5xl lg:text-6xl">

            Fast Websites

            <span className="block bg-gradient-to-r from-[#7F77DD] via-[#D4537E] to-[#EF9F27] bg-clip-text text-transparent">

              In Every Language

            </span>

          </h2>

          <p className="mt-8 text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">

            We make websites load faster on phones and computers, and we
            build them in English and Urdu so every customer in Pakistan
            can read them comfortably.

          </p>

          {/* Speed Card */}

          <motion.div
            whileHover={{ y: -8 }}
            className="mt-12 rounded-[30px] border border-white bg-white/80 p-5 shadow-xl backdrop-blur-xl sm:p-8"
          >

            <div className="flex items-center gap-4">

              <div className="rounded-2xl bg-[#7F77DD]/10 p-4">

                <HiOutlineLightningBolt size={30} className="text-[#7F77DD]" />

              </div>

              <div>

                <h3 className="text-2xl font-bold text-[#3C3489]">

                  Website Speed

                </h3>

                <p className="mt-1 text-gray-500">

                  Make your slow website fast.

                </p>

              </div>

            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">

              {speedFeatures.map((item) => (

                <div
                  key={item}
                  className="flex items-center gap-3 rounded-xl bg-[#FAF9FE] px-4 py-3 transition hover:bg-[#7F77DD] hover:text-white"
                >

                  <HiOutlineCheckCircle />

                  {item}

                </div>

              ))}

            </div>

          </motion.div>

        </motion.div>

        {/* RIGHT SIDE */}

        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          viewport={{ once: true }}
          className="relative mt-12 lg:mt-0"
        >

          {/* Floating Glow */}
          <div className="absolute -top-12 -right-10 h-40 w-40 rounded-full bg-[#7F77DD]/20 blur-3xl" />
          <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-[#D4537E]/20 blur-3xl" />

          {/* Speed Gauge */}

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="relative flex flex-col items-center overflow-hidden rounded-[32px] border border-white bg-white/90 p-8 shadow-2xl backdrop-blur-xl sm:p-10"
          >

            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#7F77DD]">

              Speed Check

            </p>

            <div className="relative mt-8 flex h-44 w-44 items-center justify-center">

              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background:
                    "conic-gradient(#7F77DD 0deg, #D4537E 160deg, #EF9F27 250deg, #E5E7EB 250deg 360deg)",
                }}
              />

              <div className="absolute inset-3 flex flex-col items-center justify-center rounded-full bg-white">

                <HiOutlineLightningBolt size={28} className="text-[#EF9F27]" />

                <p className="mt-1 text-xl font-bold text-[#3C3489]">

                  Fast

                </p>

              </div>

            </div>

            <div className="mt-8 w-full space-y-4">

              {[
                ["Images", "bg-[#7F77DD]"],
                ["Code", "bg-[#D4537E]"],
                ["Caching", "bg-[#EF9F27]"],
              ].map(([label, color], index) => (

                <div key={label}>

                  <p className="text-sm font-semibold text-[#3C3489]">

                    {label}

                  </p>

                  <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-[#FAF9FE]">

                    <motion.div
                      animate={{ width: ["15%", "85%", "15%"] }}
                      transition={{ duration: 4, repeat: Infinity, delay: index * 0.4 }}
                      className={`h-full rounded-full ${color}`}
                    />

                  </div>

                </div>

              ))}

            </div>

          </motion.div>

          {/* Multilingual Card */}

          <motion.div
            whileHover={{ y: -8 }}
            className="relative mt-8 rounded-[30px] border border-white bg-white/90 p-5 shadow-xl backdrop-blur-xl sm:p-8"
          >

            <div className="flex items-center gap-4">

              <div className="rounded-2xl bg-[#D4537E]/10 p-4">

                <HiOutlineTranslate size={30} className="text-[#D4537E]" />

              </div>

              <div>

                <h3 className="text-2xl font-bold text-[#3C3489]">

                  Multilingual Websites

                </h3>

                <p className="mt-1 text-gray-500">

                  English and Urdu, one clean design.

                </p>

              </div>

            </div>

            {/* Language Switcher Sample */}

            <div className="mt-8 rounded-2xl bg-[#FAF9FE] p-5">

              <div className="flex items-center gap-2">

                <span className="rounded-full bg-gradient-to-r from-[#7F77DD] to-[#D4537E] px-4 py-1.5 text-sm font-semibold text-white">

                  English

                </span>

                <span className="rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-[#3C3489] shadow">

                  اردو

                </span>

                <span className="ml-auto flex items-center gap-1.5 text-sm text-gray-500">

                  <HiOutlineGlobeAlt size={18} className="text-[#7F77DD]" />

                  Switch anytime

                </span>

              </div>

              <p dir="rtl" className="mt-5 text-right text-lg leading-8 text-[#3C3489]">

                ہم آپ کی ویب سائٹ بناتے ہیں

              </p>

              <p className="mt-1 text-sm text-gray-500">

                We build your website — the same page, in Urdu.

              </p>

            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">

              {languageFeatures.map((item) => (

                <div
                  key={item}
                  className="flex items-center gap-3 rounded-xl bg-[#FAF9FE] px-4 py-3 transition hover:bg-[#D4537E] hover:text-white"
                >

                  <HiOutlineCheckCircle />

                  {item}

                </div>

              ))}

            </div>

          </motion.div>

        </motion.div>

      </div>

      {/* Stats */}

      <div className="relative z-10 mx-auto mt-20 grid max-w-6xl grid-cols-1 gap-6 px-5 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">

        {[
          ["Lighter", "Compressed images"],
          ["Cleaner", "Tidied code"],
          ["Mobile", "Fast on phones"],
          ["Two Languages", "English and Urdu"],
        ].map(([value, label]) => (

          <motion.div
            key={label}
            whileHover={{ y: -8 }}
            className="rounded-[28px] border border-white bg-white/80 p-5 text-center shadow-xl backdrop-blur-xl sm:p-8"
          >

            <h3 className="text-3xl font-bold text-[#7F77DD] sm:text-4xl">
              {value}
            </h3>

            <p className="mt-3 text-gray-600">
              {label}
            </p>

          </motion.div>

        ))}

      </div>

    </section>
  );
}
