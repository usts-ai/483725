import { motion } from "framer-motion";
import { techStack } from "../data/mockData";

const layers = [
  {
    title: "Presentation",
    items: ["Razor Pages", "Bootstrap / Vue.js", "Responsive UI"],
    color: "#00AEEF",
  },
  {
    title: "Application",
    items: ["ASP.NET Core MVC 10", "Services metier", "Authentification OAuth"],
    color: "#007BFF",
  },
  {
    title: "Donnees",
    items: ["Entity Framework Core", "SQL Server", "Migration planifiee"],
    color: "#2E7D32",
  },
  {
    title: "Integration",
    items: ["RESTful APIs", "DocuSign", "Services tiers"],
    color: "#7B1FA2",
  },
];

export default function ArchitectureSection() {
  return (
    <section id="architecture" className="py-24 px-4 sm:px-6 lg:px-8 bg-white relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-[#00AEEF] font-semibold text-sm uppercase tracking-widest">
              Stack technique
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#002D62] mt-4 mb-6">
              Architecture cible moderne
            </h2>
            <p className="text-[#333333]/70 text-lg leading-relaxed mb-8">
              Une fondation robuste avec securite renforcee, tests automatises et
              APIs REST pour connecter l ensemble du ecosysteme scolaire national.
            </p>

            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80"
                alt="Developpement logiciel"
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#002D62]/90 to-transparent flex items-end p-6">
                <div className="flex gap-3 flex-wrap">
                  {techStack.slice(0, 4).map((tech) => (
                    <span
                      key={tech.name}
                      className="px-3 py-1.5 bg-white/10 backdrop-blur-md text-white text-xs rounded-full border border-white/20"
                    >
                      {tech.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <div className="space-y-4">
            {layers.map((layer, i) => (
              <motion.div
                key={layer.title}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                whileHover={{ x: 8 }}
                className="relative pl-6 border-l-4 rounded-r-2xl bg-[#F5F7FA] p-5 hover:shadow-lg transition-shadow"
                style={{ borderColor: layer.color }}
              >
                <motion.div
                  className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full border-4 border-white shadow-md"
                  style={{ backgroundColor: layer.color }}
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                />
                <h3 className="font-bold text-[#002D62] text-lg">{layer.title}</h3>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {layer.items.map((item) => (
                    <li
                      key={item}
                      className="text-sm text-[#333333]/70 px-3 py-1 bg-white rounded-lg shadow-sm"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4"
        >
          {techStack.map((tech, i) => (
            <motion.div
              key={tech.name}
              whileHover={{ y: -6, borderColor: "#00AEEF" }}
              className="text-center p-4 rounded-xl border-2 border-gray-100 bg-[#F5F7FA] transition-colors"
            >
              <motion.div
                initial={{ rotate: 0 }}
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="w-10 h-10 mx-auto mb-3 rounded-lg flex items-center justify-center text-white text-xs font-bold"
                style={{
                  background: `linear-gradient(135deg, #002D62, #00AEEF)`,
                  opacity: 1 - i * 0.05,
                }}
              >
                {tech.category.charAt(0)}
              </motion.div>
              <p className="text-xs font-semibold text-[#002D62] leading-tight">{tech.name}</p>
              <p className="text-[10px] text-[#333333]/50 mt-1">{tech.category}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
