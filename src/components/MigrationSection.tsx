import { motion } from "framer-motion";
import { migrationPhases, chartData } from "../data/mockData";

export default function MigrationSection() {
  const maxVal = 100;

  return (
    <section id="migration" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#002D62] relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#00AEEF] rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#007BFF] rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#00AEEF] font-semibold text-sm uppercase tracking-widest">
            Progression
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-4">
            Feuille de route de migration
          </h2>
          <p className="text-white/70 mt-4 max-w-2xl mx-auto">
            De WebForms legacy vers ASP.NET Core MVC 10 — suivi en temps reel.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-4">
            {migrationPhases.map((phase, i) => (
              <motion.div
                key={phase.step}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-5 hover:bg-white/10 transition-colors cursor-default"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-4">
                    <span className="w-10 h-10 rounded-full bg-[#00AEEF] text-white font-bold flex items-center justify-center text-sm">
                      {phase.step}
                    </span>
                    <div>
                      <h3 className="text-white font-semibold">{phase.title}</h3>
                      <p className="text-white/60 text-sm mt-0.5">{phase.description}</p>
                    </div>
                  </div>
                  <span className="text-[#00AEEF] font-bold text-lg">{phase.progress}%</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-[#00AEEF] to-[#40E0D0]"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${phase.progress}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: 0.2 + i * 0.1 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 sm:p-8"
          >
            <h3 className="text-white font-semibold text-lg mb-6 flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#00AEEF]" />
              Adoption MVC Core vs Legacy
            </h3>
            <div className="flex items-end justify-between gap-2 sm:gap-4 h-48 sm:h-56">
              {chartData.map((d, i) => (
                <div key={d.month} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full flex gap-0.5 sm:gap-1 items-end justify-center h-40 sm:h-48">
                    <motion.div
                      className="w-2 sm:w-4 rounded-t-md bg-white/20"
                      initial={{ height: 0 }}
                      whileInView={{ height: `${(d.legacy / maxVal) * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08, duration: 0.8 }}
                      style={{ maxHeight: "100%" }}
                    />
                    <motion.div
                      className="w-2 sm:w-4 rounded-t-md bg-gradient-to-t from-[#00AEEF] to-[#40E0D0]"
                      initial={{ height: 0 }}
                      whileInView={{ height: `${(d.modern / maxVal) * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + i * 0.08, duration: 0.8 }}
                      style={{ maxHeight: "100%" }}
                    />
                  </div>
                  <span className="text-white/50 text-xs">{d.month}</span>
                </div>
              ))}
            </div>
            <div className="flex gap-6 mt-6 justify-center">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded bg-white/20" />
                <span className="text-white/60 text-xs">WebForms</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded bg-[#00AEEF]" />
                <span className="text-white/60 text-xs">MVC Core 10</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
