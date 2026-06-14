import { BrandLogo } from "@/components/brand-logo";
import UserMenu from "./user-menu";

export default function Header() {
  const links = [
    { to: "#product", label: "Product" },
    { to: "#solutions", label: "Solutions" },
    { to: "#pricing", label: "Pricing" },
    { to: "#blog", label: "Blog" },
    { to: "#company", label: "Company" },
  ] as const;

  return (
    <header className="absolute inset-x-0 top-0 z-50 h-[80px] flex items-center bg-white border-b border-gray-100 px-6 md:px-12">
      <div className="flex w-full items-center justify-between">
        <BrandLogo />
        <nav className="hidden md:flex gap-8 text-[14px] font-medium text-[#111]">
          {links.map(({ to, label }) => (
            <a key={to} href={to} className="hover:text-black/60 transition-colors">
              {label}
            </a>
          ))}
        </nav>
        <UserMenu />
      </div>
    </header>
  );
}
