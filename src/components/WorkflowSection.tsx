import { motion } from "framer-motion";
import { workflowSteps } from "../data/mockData";

export default function WorkflowSection() {
  return (
    <section id="workflow" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#F5F7FA] to-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#00AEEF] font-semibold text-sm uppercase tracking-widest">
            Methodologie
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#002D62] mt-4">
            Flux de travail de conversion
          </h2>
        </motion.div>

        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-[#002D62] via-[#00AEEF] to-[#2E7D32] -translate-y-1/2" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {workflowSteps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -10 }}
                className="relative bg-white rounded-2xl p-6 shadow-lg border border-gray-100 text-center group"
              >
                <motion.span
                  className="inline-block text-4xl font-black text-transparent bg-clip-text bg-gradient-to-br from-[#002D62] to-[#00AEEF] mb-4"
                  whileHover={{ scale: 1.1 }}
                >
                  {step.num}
                </motion.span>
                <h3 className="font-bold text-[#002D62] mb-2 group-hover:text-[#00AEEF] transition-colors">
                  {step.title}
                </h3>
                <p className="text-sm text-[#333333]/70 leading-relaxed">{step.text}</p>
                <motion.div
                  className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-1 bg-[#00AEEF] rounded-full group-hover:w-3/4 transition-all duration-300"
                />
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-16 relative rounded-3xl overflow-hidden"
        >
          <img
            src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1200&q=80"
            alt="Equipe de projet"
            className="w-full h-48 sm:h-64 object-cover"
          />
          <div className="absolute inset-0 bg-[#002D62]/80 flex flex-col sm:flex-row items-center justify-center gap-6 p-8 text-center sm:text-left">
            <div>
              <h3 className="text-2xl font-bold text-white">Pret pour la transformation ?</h3>
              <p className="text-white/70 mt-2 max-w-md">
                Un ecosysteme unifie, performant et evolutif pour toute la communaute scolaire.
              </p>
            </div>
            <motion.span
              whileHover={{ scale: 1.05 }}
              className="inline-flex px-8 py-4 rounded-full bg-[#00AEEF] text-white font-semibold shadow-xl cursor-default"
            >
              Demarrer le projet
            </motion.span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
