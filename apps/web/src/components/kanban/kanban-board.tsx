import type { ReactNode } from "react";
import { DragDropContext, Droppable } from "@hello-pangea/dnd";

import { useKanbanBoard } from "@/hooks/use-kanban-board";
import { useIsMounted } from "@/hooks/use-is-mounted";

import { KanbanAddColumn } from "./kanban-add-column";
import { KanbanBoardContext } from "./kanban-board-context";
import { KanbanBoardHeader, KanbanBoardShell } from "./kanban-board-header";
import { KanbanColumn } from "./kanban-column";

type KanbanBoardProps = {
  userName?: string | null;
  children?: ReactNode;
};

function KanbanBoardRoot({ userName }: KanbanBoardProps) {
  const isMounted = useIsMounted();
  const board = useKanbanBoard();

  if (!isMounted || board.meta.isLoading) {
    return <div className="p-8">Loading workspace...</div>;
  }

  if (board.meta.isError) {
    return <div className="p-8 text-red-600">Failed to load your board. Please refresh.</div>;
  }

  return (
    <KanbanBoardContext.Provider value={board}>
      <KanbanBoardShell>
        <KanbanBoardHeader userName={userName} />
        <div className="flex-1 overflow-x-auto overflow-y-hidden p-8">
          <DragDropContext onDragEnd={board.actions.onDragEnd}>
            <Droppable droppableId="board" type="column" direction="horizontal">
              {(provided) => (
                <div
                  className="flex gap-6 h-full items-start"
                  {...provided.droppableProps}
                  ref={provided.innerRef}
                >
                  {board.columns.map((column, index) => (
                    <KanbanColumn key={column.id} column={column} index={index} />
                  ))}
                  {provided.placeholder}
                  <KanbanAddColumn />
                </div>
              )}
            </Droppable>
          </DragDropContext>
        </div>
      </KanbanBoardShell>
    </KanbanBoardContext.Provider>
  );
}

export const KanbanBoard = Object.assign(KanbanBoardRoot, {
  Header: KanbanBoardHeader,
  Column: KanbanColumn,
  AddColumn: KanbanAddColumn,
});
