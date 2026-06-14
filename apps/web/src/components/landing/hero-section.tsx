import { ArrowRight } from "lucide-react";

import { AppMockup } from "./app-mockup";

export function HeroSection() {
  return (
    <section className="flex flex-col md:flex-row min-h-screen">
      <div className="w-full md:w-[40%] bg-white text-[#111] px-6 md:px-12 pt-32 pb-20 flex flex-col justify-center border-r border-gray-100">
        <div className="max-w-md ml-auto md:mr-10">
          <a
            href="#"
            className="inline-flex items-center text-xs font-mono text-gray-500 hover:text-gray-800 mb-12 group transition-colors"
          >
            Early access: people operations system
            <ArrowRight className="w-3 h-3 ml-2 group-hover:translate-x-1 transition-transform" />
          </a>

          <h1 className="text-5xl md:text-[3.8rem] font-medium tracking-tight mb-8 text-[#111] leading-[1.05]">
            Run people ops
            <br />
            on autopilot
          </h1>

          <p className="text-gray-500 text-[1.1rem] leading-relaxed mb-12 font-light">
            Employee records, time-off and attendance, contracts, pre-payroll, and performance,
            automated. The people operations platform for teams building an exceptional workplace —
            without slowing down.
          </p>

          <button
            type="button"
            className="bg-[#111] hover:bg-black text-white px-6 py-3.5 rounded-[6px] text-sm font-medium transition-colors w-fit"
          >
            Join waitlist
          </button>
        </div>
      </div>

      <div className="w-full md:w-[60%] relative overflow-hidden bg-white pt-32 pb-20 flex items-center justify-center">
        <div
          className="absolute inset-0 z-0 opacity-80"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "blur(20px)",
            transform: "scale(1.1)",
          }}
        >
          <div className="absolute inset-0 bg-white/70" />
        </div>
        <AppMockup />
      </div>
    </section>
  );
}
