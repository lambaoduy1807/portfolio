import { motion } from "motion/react";
import { ArrowUpRight, Download } from "lucide-react";
import { profileInfo, socialLinks } from "@/app/data";

export function Contact() {
  return (
    <section className="py-24 bg-slate-950 relative overflow-hidden" id="contact">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-48 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl" />
      </div>
      <div className="container mx-auto px-4 relative z-10 max-w-5xl">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">Let's Connect</span>
          </h2>
          <p className="text-slate-300 max-w-2xl mx-auto text-lg">Interested in AI automation, backend development, or an internship opportunity? Reach out.</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-7 md:p-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
            <div>
              <p className="text-white text-2xl font-semibold">{profileInfo.name}</p>
              <p className="text-slate-400 mt-1">{profileInfo.location}</p>
            </div>
            <a href="/cv/Lam_Bao_Duy_AI_Automation_CV.pdf" download className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-3 text-white hover:from-indigo-700 hover:to-violet-700 transition-colors">
              <Download className="w-4 h-4" /> Download CV
            </a>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {socialLinks.map((social, index) => (
              <motion.a key={social.label} href={social.url} target={social.url.startsWith("mailto:") || social.url.startsWith("tel:") ? undefined : "_blank"} rel="noopener noreferrer" className="flex items-center gap-4 rounded-xl bg-slate-900/70 p-4 text-slate-300 hover:text-indigo-300 hover:bg-slate-900 transition-colors" initial={{ opacity: 0, x: index % 2 === 0 ? -12 : 12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08, duration: 0.3 }}>
                <span className="w-10 h-10 bg-slate-700/70 rounded-lg flex items-center justify-center"><social.icon className="w-5 h-5" /></span>
                <span className="font-medium text-sm break-all">{social.label}</span>
                <ArrowUpRight className="ml-auto w-4 h-4 shrink-0 text-slate-500" />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
