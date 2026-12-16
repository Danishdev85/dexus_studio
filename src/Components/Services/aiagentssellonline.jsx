import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  HiOutlineChat,
  HiOutlineShoppingBag,
  HiOutlineCheckCircle,
} from "react-icons/hi";

/* Example conversation shown in the chat mockup — a fictional boutique
   customer, labelled "Example conversation" in the UI. */

const chatMessages = [
  { from: "customer", text: "Hi! Do you deliver to Lahore?" },
  { from: "agent", text: "Yes, we deliver all over Pakistan." },
  { from: "customer", text: "Is the blue lawn suit available in medium?" },
  { from: "agent", text: "Yes, it is in stock in medium, and cash on delivery is available." },
  { from: "customer", text: "Great, please book one for me." },
  { from: "agent", text: "Done! Your order is booked. I will share the tracking details with you." },
];

const aiFeatures = [
  "Answers customers day and night",
  "Takes bookings and appointments",
  "Qualifies leads before you call",
  "Knows your services and prices",
  "Hands over to you when needed",
  "Polite, clear replies every time",
];

const sellFeatures = [
  "Online store for your shop",
  "Cash on delivery orders",
  "JazzCash and Easypaisa payments",
  "Order tracking for customers",
  "Product catalogue with photos",
  "Discount codes and offers",
  "Mobile-friendly shopping",
];

function ChatMockup() {
  const [visible, setVisible] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setVisible((current) => (current >= chatMessages.length ? 0 : current + 1));
    }, 1100);
    return () => clearInterval(timer);
  }, []);

  const nextIsAgent =
    visible < chatMessages.length && chatMessages[visible].from === "agent";

  return (
    <div className="overflow-hidden rounded-[32px] border border-white bg-white/90 shadow-2xl backdrop-blur-xl">

      {/* Chat Header */}

      <div className="flex items-center gap-3 border-b border-gray-200 bg-white px-6 py-4">

        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#7F77DD] to-[#D4537E]">

          <HiOutlineChat size={22} className="text-white" />

        </div>

        <div className="flex-1">

          <p className="font-bold text-[#3C3489]">Dexus AI Agent</p>

          <p className="flex items-center gap-1.5 text-sm text-gray-500">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            Online
          </p>

        </div>

        <span className="rounded-full bg-[#7F77DD]/10 px-3 py-1 text-xs font-semibold text-[#7F77DD]">
          Example conversation
        </span>

      </div>

      {/* Messages */}

      <div className="flex min-h-[380px] flex-col justify-end gap-3 bg-[#FAF9FE] p-5 sm:p-6">

        {chatMessages.slice(0, visible).map((message, index) => (
          <motion.div
            key={`${index}-${message.text}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 sm:text-base ${
              message.from === "customer"
                ? "self-end bg-[#7F77DD] text-white"
                : "self-start border border-white bg-white text-[#3C3489] shadow"
            }`}
          >
            {message.text}
          </motion.div>
        ))}

        {nextIsAgent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-1.5 self-start rounded-2xl border border-white bg-white px-4 py-3 shadow"
          >
            {[0, 1, 2].map((dot) => (
              <motion.span
                key={dot}
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 0.9, repeat: Infinity, delay: dot * 0.15 }}
                className="h-2 w-2 rounded-full bg-[#7F77DD]"
              />
            ))}
          </motion.div>
        )}

      </div>

    </div>
  );
}

export default function AiAgentsSellOnline() {
  return (
    <section className="relative overflow-hidden bg-[#FAF9FE] py-20 sm:py-24 lg:py-32">

      {/* Background */}

      <div className="absolute inset-0">

        <div className="absolute -left-52 top-0 h-[650px] w-[650px] rounded-full bg-[#7F77DD]/10 blur-[170px]" />

        <div className="absolute -right-52 bottom-0 h-[650px] w-[650px] rounded-full bg-[#D4537E]/10 blur-[180px]" />

        <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#EF9F27]/5 blur-[120px]" />

        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(#3C3489 1px, transparent 1px), linear-gradient(90deg,#3C3489 1px,transparent 1px)",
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

            AI Agents & Online Stores

          </span>

          <h2 className="mt-6 text-4xl font-bold leading-tight text-[#3C3489] sm:text-5xl lg:text-6xl">

            AI That Talks to Your Customers

            <span className="block bg-gradient-to-r from-[#7F77DD] via-[#D4537E] to-[#EF9F27] bg-clip-text text-transparent">

              While You Work

            </span>

          </h2>

          <p className="mt-8 text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">

            Our AI agents answer customers, take bookings and qualify leads
            around the clock, and our online stores let shops sell with cash
            on delivery and local payments.

          </p>

          {/* AI Agents Card */}

          <motion.div
            whileHover={{ y: -8 }}
            className="mt-12 rounded-[30px] border border-white bg-white/80 p-5 shadow-xl backdrop-blur-xl sm:p-8"
          >

            <div className="flex items-center gap-4">

              <div className="rounded-2xl bg-[#7F77DD]/10 p-4">

                <HiOutlineChat size={30} className="text-[#7F77DD]" />

              </div>

              <div>

                <h3 className="text-2xl font-bold text-[#3C3489]">

                  AI Agents in Action

                </h3>

                <p className="mt-1 text-gray-500">

                  A helpful assistant for your business, day and night.

                </p>

              </div>

            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">

              {aiFeatures.map((item) => (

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

          {/* Chat Mockup */}

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="relative"
          >

            <ChatMockup />

          </motion.div>

          {/* Sell Online Card */}

          <motion.div
            whileHover={{ y: -8 }}
            className="relative mt-8 rounded-[30px] border border-white bg-white/90 p-5 shadow-xl backdrop-blur-xl sm:p-8"
          >

            <div className="flex items-center gap-4">

              <div className="rounded-2xl bg-[#D4537E]/10 p-4">

                <HiOutlineShoppingBag size={30} className="text-[#D4537E]" />

              </div>

              <div>

                <h3 className="text-2xl font-bold text-[#3C3489]">

                  Sell Online

                </h3>

                <p className="mt-1 text-gray-500">

                  Your shop, open for orders all day, every day.

                </p>

              </div>

            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">

              {sellFeatures.map((item) => (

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

      {/* Floating Stats */}

      <div className="relative z-10 mx-auto mt-20 grid max-w-4xl grid-cols-1 gap-6 px-5 sm:grid-cols-3 sm:px-6">

        {[
          ["24/7", "Always Online"],
          ["Instant", "Customer Replies"],
          ["Human", "Handover When Needed"],
        ].map(([value, label]) => (

          <motion.div
            key={label}
            whileHover={{ y: -8 }}
            className="rounded-[28px] border border-white bg-white/80 p-6 text-center shadow-xl backdrop-blur-xl sm:p-8"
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
