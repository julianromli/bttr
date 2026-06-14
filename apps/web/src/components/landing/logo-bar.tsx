import { Box, Clock } from "lucide-react";
import type { ReactNode } from "react";

const LOGOS: { id: string; content: ReactNode }[] = [
  { id: "way-1", content: <span className="tracking-tighter">\// WAY</span> },
  {
    id: "zero",
    content: (
      <>
        <Box className="w-5 h-5 text-black" /> Zero
      </>
    ),
  },
  {
    id: "faculty",
    content: <span className="font-sans font-medium text-sm tracking-[0.2em]">FACULTY</span>,
  },
  {
    id: "synthflow",
    content: (
      <>
        <span className="text-xl">S</span> Synthflow
      </>
    ),
  },
  {
    id: "din-psykolog",
    content: (
      <>
        <div className="w-4 h-4 rounded-full bg-[#111] text-white text-[10px] flex items-center justify-center">
          D
        </div>
        din psykolog
      </>
    ),
  },
  {
    id: "strise",
    content: (
      <>
        Strise<span className="text-[10px] align-super">®</span>
      </>
    ),
  },
  { id: "shook", content: <span className="font-black italic tracking-tighter">SHOOK</span> },
  {
    id: "clock-cloud",
    content: (
      <>
        <Clock className="w-4 h-4" /> Clock&Cloud
      </>
    ),
  },
  { id: "way-2", content: <span className="tracking-tighter">\// WAY</span> },
];

export function LogoBar() {
  return (
    <section className="bg-white py-12 border-b border-gray-100">
      <div className="container mx-auto px-6 max-w-[1400px] flex flex-wrap justify-center md:justify-between items-center gap-10 opacity-60">
        {LOGOS.map((logo) => (
          <div
            key={logo.id}
            className="text-[#111] font-bold text-xl flex items-center gap-2 grayscale transition-all cursor-pointer"
          >
            {logo.content}
          </div>
        ))}
      </div>
    </section>
  );
}
