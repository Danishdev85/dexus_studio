import { motion } from "framer-motion";
import {
  HiOutlineMap,
  HiOutlineCursorClick,
  HiOutlineCheckCircle,
  HiOutlineLocationMarker,
  HiOutlineSearch,
} from "react-icons/hi";

const foundFeatures = [
  "Google Business Profile setup",
  "Google Maps listing",
  "Local search keywords",
  "Customer reviews guidance",
  "Business info correct everywhere",
  "Photos and opening hours kept updated",
];

const landingFeatures = [
  "Fast loading pages",
  "One clear goal per page",
  "Trust signals that reassure",
  "Mobile-first design",
  "Matches the ad it follows",
  "Simple enquiry form",
];

export default function GetFoundLanding() {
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

            Local SEO & Landing Pages

          </span>

          <h2 className="mt-6 text-4xl font-bold leading-tight text-[#3C3489] sm:text-5xl lg:text-6xl">

            Get Found on Google

            <span className="block bg-gradient-to-r from-[#7F77DD] via-[#D4537E] to-[#EF9F27] bg-clip-text text-transparent">

              And Turn Clicks Into Customers

            </span>

          </h2>

          <p className="mt-8 text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">

            Local SEO puts your business on Google Maps and in local search
            results, and landing pages turn the clicks from your ads into
            real enquiries.

          </p>

          {/* Get Found Card */}

          <motion.div
            whileHover={{ y: -8 }}
            className="mt-12 rounded-[30px] border border-white bg-white/80 p-5 shadow-xl backdrop-blur-xl sm:p-8"
          >

            <div className="flex items-center gap-4">

              <div className="rounded-2xl bg-[#7F77DD]/10 p-4">

                <HiOutlineMap size={30} className="text-[#7F77DD]" />

              </div>

              <div>

                <h3 className="text-2xl font-bold text-[#3C3489]">

                  Get Found on Google

                </h3>

                <p className="mt-1 text-gray-500">

                  Be the business nearby customers find first.

                </p>

              </div>

            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">

              {foundFeatures.map((item) => (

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

          {/* Map Mockup */}

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="relative overflow-hidden rounded-[32px] border border-white bg-white/90 shadow-2xl backdrop-blur-xl"
          >

            <div
              className="relative h-64 opacity-100 sm:h-72"
              style={{
                backgroundImage:
                  "linear-gradient(#3C3489 1px, transparent 1px), linear-gradient(90deg,#3C3489 1px,transparent 1px)",
                backgroundSize: "56px 56px",
                backgroundColor: "#F3F1FD",
              }}
            >

              <div className="absolute left-0 top-1/3 h-1.5 w-full rotate-[-8deg] bg-white shadow" />
              <div className="absolute left-1/4 top-0 h-full w-1.5 bg-white shadow" />
              <div className="absolute bottom-8 left-0 h-1.5 w-full rotate-[6deg] bg-white shadow" />

              {/* Pulsing Pin */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">

                <motion.div
                  animate={{ scale: [1, 1.8], opacity: [0.5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 rounded-full bg-[#D4537E]/40"
                />

                <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#7F77DD] to-[#D4537E] shadow-xl">

                  <HiOutlineLocationMarker size={28} className="text-white" />

                </div>

              </div>

              {/* Search Bar */}
              <div className="absolute left-4 right-4 top-4 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-lg">

                <HiOutlineSearch size={20} className="text-[#7F77DD]" />

                <p className="text-sm font-medium text-[#3C3489]">

                  Best boutique near me

                </p>

              </div>

              {/* Listing Card */}
              <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-white p-4 shadow-xl sm:right-auto sm:w-72">

                <p className="font-bold text-[#3C3489]">

                  Your Business

                </p>

                <p className="mt-1 text-sm text-gray-500">

                  Open now &middot; Multan

                </p>

                <p className="mt-2 inline-block rounded-full bg-[#7F77DD]/10 px-3 py-1 text-xs font-semibold text-[#7F77DD]">

                  Listed on Google Maps

                </p>

              </div>

            </div>

          </motion.div>

          {/* Landing Pages Card */}

          <motion.div
            whileHover={{ y: -8 }}
            className="relative mt-8 rounded-[30px] border border-white bg-white/90 p-5 shadow-xl backdrop-blur-xl sm:p-8"
          >

            <div className="flex items-center gap-4">

              <div className="rounded-2xl bg-[#D4537E]/10 p-4">

                <HiOutlineCursorClick size={30} className="text-[#D4537E]" />

              </div>

              <div>

                <h3 className="text-2xl font-bold text-[#3C3489]">

                  Landing Pages for Ads

                </h3>

                <p className="mt-1 text-gray-500">

                  Every click deserves a page built to convert it.

                </p>

              </div>

            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">

              {landingFeatures.map((item) => (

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
          ["Google Maps", "Your business listed"],
          ["Local", "Search keywords"],
          ["One Goal", "Every page"],
          ["Mobile-First", "Built for phones"],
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
