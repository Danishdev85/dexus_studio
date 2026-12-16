import { motion } from "framer-motion";
import {
  HiOutlineChartBar,
  HiOutlineCalendar,
  HiOutlineCheckCircle,
} from "react-icons/hi";

const dashboardFeatures = [
  "Sales overview at a glance",
  "Stock alerts before you run out",
  "Order tracking in one place",
  "Daily and monthly reports",
  "Low-stock warnings",
  "Simple labels, no jargon",
  "Works on your phone",
];

const bookingFeatures = [
  "Online booking calendar",
  "Appointments for clinics and salons",
  "Table booking for restaurants",
  "Automatic reminders",
  "No double bookings",
  "Customer details saved",
  "Cancel and reschedule",
];

export default function DashboardsBooking() {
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

            Dashboards & Booking Systems

          </span>

          <h2 className="mt-6 text-4xl font-bold leading-tight text-[#3C3489] sm:text-5xl lg:text-6xl">

            Your Whole Business

            <span className="block bg-gradient-to-r from-[#7F77DD] via-[#D4537E] to-[#EF9F27] bg-clip-text text-transparent">

              In One Panel

            </span>

          </h2>

          <p className="mt-8 text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">

            Business dashboards put sales, stock and orders in one place you
            can check from your phone, and booking systems take appointments
            and table bookings online without double bookings.

          </p>

          {/* Dashboards Card */}

          <motion.div
            whileHover={{ y: -8 }}
            className="mt-12 rounded-[30px] border border-white bg-white/80 p-5 shadow-xl backdrop-blur-xl sm:p-8"
          >

            <div className="flex items-center gap-4">

              <div className="rounded-2xl bg-[#7F77DD]/10 p-4">

                <HiOutlineChartBar size={30} className="text-[#7F77DD]" />

              </div>

              <div>

                <h3 className="text-2xl font-bold text-[#3C3489]">

                  Business Dashboards

                </h3>

                <p className="mt-1 text-gray-500">

                  Sales, stock and orders, clear at a glance.

                </p>

              </div>

            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">

              {dashboardFeatures.map((item) => (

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

          {/* Dashboard Mockup */}

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="relative overflow-hidden rounded-[32px] border border-white bg-white/90 shadow-2xl backdrop-blur-xl"
          >

            <div className="flex items-center gap-2 border-b border-gray-200 bg-white px-6 py-4">

              <div className="h-3 w-3 rounded-full bg-red-400" />
              <div className="h-3 w-3 rounded-full bg-yellow-400" />
              <div className="h-3 w-3 rounded-full bg-green-400" />

              <p className="ml-4 text-sm font-semibold text-[#3C3489]">

                Business Dashboard

              </p>

            </div>

            <div className="space-y-6 p-5 sm:p-8">

              <div className="grid grid-cols-3 gap-2 sm:gap-4">

                {[
                  ["Sales", "bg-[#7F77DD]/10"],
                  ["Orders", "bg-[#D4537E]/10"],
                  ["Stock", "bg-[#EF9F27]/10"],
                ].map(([label, color]) => (

                  <div
                    key={label}
                    className={`flex h-24 items-end rounded-2xl p-4 ${color}`}
                  >

                    <p className="text-sm font-semibold text-[#3C3489]">

                      {label}

                    </p>

                  </div>

                ))}

              </div>

              <div className="h-40 overflow-hidden rounded-3xl bg-[#FAF9FE] p-5 sm:h-48 sm:p-8">

                <div className="flex h-full items-end gap-5">

                  <motion.div
                    animate={{ height: [70, 120, 90, 70] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="w-10 rounded-t-xl bg-[#7F77DD]"
                  />

                  <motion.div
                    animate={{ height: [120, 80, 150, 120] }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="w-10 rounded-t-xl bg-[#D4537E]"
                  />

                  <motion.div
                    animate={{ height: [80, 150, 110, 80] }}
                    transition={{ duration: 3.5, repeat: Infinity }}
                    className="w-10 rounded-t-xl bg-[#EF9F27]"
                  />

                  <motion.div
                    animate={{ height: [100, 70, 140, 100] }}
                    transition={{ duration: 4.2, repeat: Infinity }}
                    className="w-10 rounded-t-xl bg-[#3C3489]"
                  />

                </div>

              </div>

            </div>

          </motion.div>

          {/* Booking Systems Card */}

          <motion.div
            whileHover={{ y: -8 }}
            className="relative mt-8 rounded-[30px] border border-white bg-white/90 p-5 shadow-xl backdrop-blur-xl sm:p-8"
          >

            <div className="flex items-center gap-4">

              <div className="rounded-2xl bg-[#D4537E]/10 p-4">

                <HiOutlineCalendar size={30} className="text-[#D4537E]" />

              </div>

              <div>

                <h3 className="text-2xl font-bold text-[#3C3489]">

                  Booking Systems

                </h3>

                <p className="mt-1 text-gray-500">

                  Appointments and tables, booked online.

                </p>

              </div>

            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">

              {bookingFeatures.map((item) => (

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
          ["All in One", "Sales, stock and orders"],
          ["Live", "Stock alerts"],
          ["No Double", "Bookings"],
          ["Mobile", "Works on your phone"],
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
