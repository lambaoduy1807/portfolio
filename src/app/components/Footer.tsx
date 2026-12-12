import { BrainCircuit } from "lucide-react";
import { profileInfo } from "@/app/data";

export function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-indigo-600 to-violet-600 rounded-lg flex items-center justify-center">
              <BrainCircuit className="w-5 h-5 text-white" />
            </div>
            <span className="text-slate-400">{profileInfo.name} | AI & Backend</span>
          </div>
          <div className="text-slate-400 text-sm text-center md:text-left">
            Copyright {new Date().getFullYear()} {profileInfo.name}. Built with React, Java, and AI.
          </div>
          <div className="text-slate-500 text-sm">Turning data into useful workflows</div>
        </div>
      </div>
    </footer>
  );
}
