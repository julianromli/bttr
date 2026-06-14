import {
  ArrowUp,
  Box,
  CheckSquare,
  ChevronsUpDown,
  Clock,
  FileBadge,
  FileText,
  Inbox,
  Plus,
  Search,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type NavItem = {
  icon: LucideIcon;
  label: string;
  active?: boolean;
};

const organizationNav: NavItem[] = [
  { icon: Users, label: "People" },
  { icon: Box, label: "Agents" },
  { icon: Users, label: "Groups" },
  { icon: Box, label: "Locations" },
  { icon: Clock, label: "Time off" },
  { icon: CheckSquare, label: "Attendance" },
  { icon: FileText, label: "Documents" },
  { icon: FileBadge, label: "Performance" },
];

const personalNav: NavItem[] = [
  { icon: Inbox, label: "Inbox" },
  { icon: CheckSquare, label: "Tasks" },
];

function SidebarNavItem({ icon: Icon, label, active }: NavItem) {
  return (
    <div
      className={`flex items-center gap-2 px-2 py-1.5 text-sm rounded-md cursor-pointer transition-colors ${
        active ? "text-gray-800 bg-white shadow-sm font-medium" : "text-gray-600 hover:bg-gray-100"
      }`}
    >
      <Icon className="w-4 h-4 text-gray-400" /> {label}
    </div>
  );
}

function SidebarSection({ title, items }: { title: string; items: NavItem[] }) {
  return (
    <div>
      <div className="text-[10px] text-gray-400 font-medium px-2 mb-2 uppercase tracking-wider">
        {title}
      </div>
      {items.map((item) => (
        <SidebarNavItem key={item.label} {...item} />
      ))}
    </div>
  );
}

export function AppMockup() {
  return (
    <div className="relative z-10 w-full max-w-2xl bg-white/95 backdrop-blur-xl rounded-xl shadow-2xl overflow-hidden border border-white/60 flex h-[600px] -mr-32 md:mr-0 ml-8 md:ml-0">
      <div className="w-64 bg-white/40 border-r border-gray-100 p-4 flex flex-col gap-6">
        <div className="flex items-center gap-2 px-2 mt-2">
          <div className="w-6 h-6 bg-[#2a2a2a] rounded-full text-white flex items-center justify-center text-xs font-bold">
            N
          </div>
          <span className="font-medium text-sm text-gray-800">Northwind</span>
          <ChevronsUpDown className="w-3 h-3 ml-auto text-gray-400" />
        </div>

        <div>
          <div className="text-[10px] text-gray-400 font-medium px-2 mb-2 uppercase tracking-wider">
            Assistant
          </div>
          <SidebarNavItem icon={Plus} label="New chat" />
          <SidebarNavItem icon={Search} label="Chats" active />
        </div>

        <SidebarSection title="Organization" items={organizationNav} />
        <SidebarSection title="Personal" items={personalNav} />
      </div>

      <div className="flex-1 flex flex-col bg-white">
        <div className="h-12 border-b border-gray-100 flex items-center px-4 gap-2 text-sm text-gray-500">
          <Search className="w-4 h-4" /> Chats <span className="text-gray-300">›</span>{" "}
          <span className="text-gray-800">New</span>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-gradient-to-b from-white to-gray-50/30">
          <h2 className="text-2xl font-medium mb-2 text-gray-800">Hi there</h2>
          <p className="text-gray-500 mb-12 text-sm">What would you like to automate today?</p>

          <div className="w-full max-w-[400px] bg-white rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.04)] border border-gray-100 p-4 transition-all hover:shadow-[0_4px_25px_rgba(0,0,0,0.08)]">
            <div className="text-left text-sm mb-6 min-h-[40px] text-gray-700 leading-relaxed">
              Set up my organization from the employee data in our Slack workspace{" "}
              <span className="animate-pulse text-gray-300 font-light">|</span>
            </div>
            <div className="flex items-center justify-between">
              <button
                type="button"
                className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-gray-50 transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
              <button
                type="button"
                className="w-8 h-8 rounded-full bg-black flex items-center justify-center text-white hover:bg-black/80 transition-colors shadow-sm"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
