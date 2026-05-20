import { motion } from "framer-motion";
import { stats } from "../data/mockData";

export default function StatsBar() {
  return (
    <section className="relative -mt-20 z-20 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -8, boxShadow: "0 25px 50px rgba(0,45,98,0.15)" }}
            className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100 text-center"
          >
            <p className="text-3xl sm:text-4xl font-bold text-[#002D62]">
              {stat.value}
              <span className="text-[#00AEEF]">{stat.suffix}</span>
            </p>
            <p className="text-sm text-[#333333]/70 mt-2">{stat.label}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
