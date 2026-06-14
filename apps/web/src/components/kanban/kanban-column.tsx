import { useState } from "react";
import { Draggable, Droppable } from "@hello-pangea/dnd";
import { Plus, Trash2 } from "lucide-react";
import type { ColumnView } from "@bttr-saas/shared/kanban";

import { InlineAddForm, InlineEditField } from "@/components/inline-edit/inline-edit";

import { useKanbanBoardContext } from "./kanban-board-context";
import { KanbanTaskCard } from "./kanban-task-card";

type KanbanColumnProps = {
  column: ColumnView;
  index: number;
};

export function KanbanColumn({ column, index }: KanbanColumnProps) {
  const { actions } = useKanbanBoardContext();
  const [isAddingTask, setIsAddingTask] = useState(false);

  return (
    <Draggable draggableId={column.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          className={`w-[320px] shrink-0 bg-gray-100/80 rounded-2xl flex flex-col border border-gray-200/50 ${snapshot.isDragging ? "shadow-2xl ring-2 ring-blue-500/20" : ""}`}
        >
          <div
            className="p-3 flex items-center justify-between group"
            {...provided.dragHandleProps}
          >
            <InlineEditField
              value={column.title}
              onSave={(title) => actions.updateColumnTitle(column.id, title)}
              renderView={(title, onStartEdit) => (
                <span
                  className="flex-1 px-2 py-1 text-sm font-semibold text-gray-900 cursor-pointer"
                  onClick={onStartEdit}
                >
                  {title}{" "}
                  <span className="text-gray-400 font-normal ml-1">({column.tasks.length})</span>
                </span>
              )}
            />

            <button
              type="button"
              onClick={() => actions.deleteColumn(column.id)}
              className="p-1.5 text-gray-400 hover:bg-white hover:text-red-500 hover:shadow-sm rounded-md opacity-0 group-hover:opacity-100 transition-all"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          <Droppable droppableId={column.id} type="task">
            {(droppableProvided, droppableSnapshot) => (
              <div
                ref={droppableProvided.innerRef}
                {...droppableProvided.droppableProps}
                className={`flex-1 px-3 py-1 flex flex-col gap-2 min-h-[50px] transition-colors ${droppableSnapshot.isDraggingOver ? "bg-gray-200/50" : ""}`}
              >
                {column.tasks.map((task, taskIndex) => (
                  <KanbanTaskCard
                    key={task.id}
                    task={task}
                    index={taskIndex}
                    columnId={column.id}
                  />
                ))}
                {droppableProvided.placeholder}
              </div>
            )}
          </Droppable>

          <div className="p-3 mt-1">
            {isAddingTask ? (
              <InlineAddForm
                placeholder="Enter a title for this card..."
                submitLabel="Add Card"
                multiline
                onSubmit={(content) => {
                  actions.addTask(column.id, content);
                  setIsAddingTask(false);
                }}
                onCancel={() => setIsAddingTask(false)}
              />
            ) : (
              <button
                type="button"
                onClick={() => setIsAddingTask(true)}
                className="flex items-center gap-2 px-3 py-2 w-full hover:bg-gray-200/60 rounded-xl text-gray-600 font-medium text-sm transition-colors"
              >
                <Plus className="w-4 h-4" /> Add a card
              </button>
            )}
          </div>
        </div>
      )}
    </Draggable>
  );
}
