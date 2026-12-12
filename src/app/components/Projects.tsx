import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/app/components/ui/badge";
import { projects } from "@/app/data";

export function Projects() {
  return (
    <section className="py-24 bg-slate-900" id="projects">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
              Featured Projects
            </span>
          </h2>
          <p className="text-slate-300 max-w-2xl mx-auto text-lg">
            Web and mobile applications built with Java and Spring Boot, alongside projects in AI automation and machine learning.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -10 }}
              className="group"
            >
              <div className="relative h-full bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl overflow-hidden hover:border-indigo-500/50 transition-all duration-300">
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity`}></div>
                
                <div className="relative z-10 p-6 md:p-7">
                    <div className="flex justify-between items-start gap-4 mb-5">
                      <span className="text-xs uppercase tracking-[0.2em] text-indigo-300">{project.period}</span>
                    </div>
                    <h3 className="text-2xl font-semibold text-white mb-3">{project.title}</h3>
                    
                    <p className="text-slate-300 mb-5 leading-relaxed">{project.description}</p>

                    <div className="flex flex-wrap gap-2 mb-5">
                      {project.tech.map((tech) => (
                        <Badge 
                          key={tech}
                          variant="secondary"
                          className="bg-slate-700/50 text-slate-200 border border-slate-600/50"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    {project.links.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-700/70">
                        {project.links.map((link) => (
                          <a key={link.label} href={link.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-500/30 bg-indigo-500/5 px-3 py-2 text-sm text-indigo-200 hover:bg-indigo-500/15 hover:border-indigo-400/50 transition-colors">
                            {link.label}<ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        ))}
                      </div>
                    )}

                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
