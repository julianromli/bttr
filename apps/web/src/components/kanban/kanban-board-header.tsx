import type { ReactNode } from "react";

type KanbanBoardHeaderProps = {
  userName?: string | null;
};

export function KanbanBoardHeader({ userName }: KanbanBoardHeaderProps) {
  return (
    <div className="px-8 py-6 bg-white border-b border-gray-100 flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Project Board</h1>
        <p className="text-gray-500 text-sm mt-1">Welcome back, {userName || "User"}</p>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex -space-x-2">
          <div className="w-8 h-8 rounded-full bg-blue-100 border-2 border-white" />
          <div className="w-8 h-8 rounded-full bg-emerald-100 border-2 border-white" />
          <div className="w-8 h-8 rounded-full bg-amber-100 border-2 border-white" />
        </div>
        <button
          type="button"
          className="h-9 px-4 bg-[#111] text-white rounded-md text-sm font-medium hover:bg-black transition-colors ml-2"
        >
          Share
        </button>
      </div>
    </div>
  );
}

type KanbanBoardShellProps = {
  children: ReactNode;
};

export function KanbanBoardShell({ children }: KanbanBoardShellProps) {
  return (
    <div className="flex flex-col h-full bg-[#FAFAFA] min-h-[calc(100vh-80px)]">{children}</div>
  );
}
