import { motion } from "motion/react";
import { ArrowDown, Download, MapPin } from "lucide-react";
import { profileInfo } from "@/app/data";

export function Hero() {
  return (
    <section className="min-h-screen flex items-center relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <div className="absolute inset-0 bg-grid-pattern opacity-10" />
      <div className="absolute -top-40 right-0 w-[30rem] h-[30rem] rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />
      <div className="container mx-auto px-4 relative z-10 pt-20">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/20 bg-indigo-400/10 px-4 py-2 text-sm text-indigo-200 mb-8">
            <MapPin className="w-4 h-4" />
            {profileInfo.tagline}
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tight">
            <span className="text-white">{profileInfo.name.split(" ").slice(0, -1).join(" ")} </span>
            <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-amber-300 bg-clip-text text-transparent">{profileInfo.name.split(" ").at(-1)}</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-200 mb-5">{profileInfo.role}</p>
          <p className="text-slate-400 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">{profileInfo.summary}</p>
          <div className="flex flex-wrap gap-4 justify-center mt-9">
            <a href="/cv/Lam_Bao_Duy_AI_Automation_CV.pdf" download className="inline-flex items-center justify-center rounded-md bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 text-white font-medium hover:from-indigo-700 hover:to-violet-700 transition-colors">
              <Download className="mr-2 w-4 h-4" /> Download CV
            </a>
            <a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-md border border-indigo-500/50 px-6 py-3 text-indigo-200 font-medium hover:bg-indigo-500/10 transition-colors">
              Contact me <ArrowDown className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
