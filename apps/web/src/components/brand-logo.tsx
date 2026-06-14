import { Link } from "@tanstack/react-router";

type BrandLogoProps = {
  className?: string;
};

export function BrandLogo({ className }: BrandLogoProps) {
  return (
    <Link
      to="/"
      className={`flex items-center gap-2 font-semibold text-[17px] tracking-tight text-[#111] ${className ?? ""}`}
    >
      <div className="w-6 h-6 bg-[#111] rounded-[4px] flex items-center justify-center">
        <div className="w-2 h-2 bg-white rounded-full" />
      </div>
      Taito.ai
    </Link>
  );
}
