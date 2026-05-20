import { motion } from "framer-motion";
import { footerLinks, socialLinks } from "../data/mockData";

export default function Footer() {
  return (
    <footer className="bg-[#002D62] text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <motion.div
          className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-[#00AEEF] blur-3xl"
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 10, repeat: Infinity }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="sm:col-span-2 lg:col-span-1">
            <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#00AEEF] to-[#007BFF] flex items-center justify-center font-bold">
                MVC
              </div>
              <div>
                <p className="font-bold">Migration Scolarite</p>
                <p className="text-[#00AEEF] text-xs">ASP.NET Core MVC 10</p>
              </div>
            </motion.div>
            <p className="text-white/60 text-sm leading-relaxed">
              Conversion nationale de l ecosysteme de gestion de scolarite vers une
              architecture moderne et securisee.
            </p>
            <div className="flex gap-3 mt-6">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  whileHover={{ y: -4, backgroundColor: "#00AEEF" }}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-xs font-semibold transition-colors"
                >
                  {social.name.charAt(0)}
                </motion.a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-semibold text-[#00AEEF] capitalize mb-4">{category}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <motion.a
                      href="#"
                      whileHover={{ x: 6, color: "#00AEEF" }}
                      className="text-white/60 text-sm hover:text-white transition-colors inline-block"
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          className="h-px bg-gradient-to-r from-transparent via-[#00AEEF] to-transparent my-10 origin-left"
        />

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-white/50 text-sm">
          <p>2026 Migration Scolarite — Tous droits reserves</p>
          <div className="flex gap-6">
            {footerLinks.legal.map((item) => (
              <motion.a
                key={item}
                href="#"
                whileHover={{ color: "#00AEEF" }}
                className="hover:text-white transition-colors"
              >
                {item}
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
