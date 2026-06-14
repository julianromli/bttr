import { createContext, useContext } from "react";

import type { KanbanBoardActions } from "@/hooks/use-kanban-board";
import type { ColumnView } from "@bttr-saas/shared/kanban";

export type KanbanBoardContextValue = {
  columns: ColumnView[];
  actions: KanbanBoardActions;
  meta: {
    isLoading: boolean;
    isError: boolean;
  };
};

export const KanbanBoardContext = createContext<KanbanBoardContextValue | null>(null);

export function useKanbanBoardContext() {
  const context = useContext(KanbanBoardContext);
  if (!context) {
    throw new Error("useKanbanBoardContext must be used within KanbanBoard");
  }
  return context;
}
