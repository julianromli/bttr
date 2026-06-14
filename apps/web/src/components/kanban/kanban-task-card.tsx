import { useEffect, useState } from "react";
import { Draggable } from "@hello-pangea/dnd";
import { Edit2, Trash2 } from "lucide-react";

import { useKanbanBoardContext } from "./kanban-board-context";

type KanbanTaskCardProps = {
  task: { id: string; content: string };
  index: number;
  columnId: string;
};

export function KanbanTaskCard({ task, index, columnId }: KanbanTaskCardProps) {
  const { actions } = useKanbanBoardContext();
  const [isEditing, setIsEditing] = useState(false);
  const [content, setContent] = useState(task.content);

  useEffect(() => {
    setContent(task.content);
  }, [task.content]);

  const handleSave = () => {
    if (content.trim()) {
      actions.updateTask(columnId, task.id, content);
    } else {
      setContent(task.content);
    }
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="bg-white p-3 rounded-xl shadow-sm border border-blue-400 z-10">
        <textarea
          autoFocus
          className="w-full text-sm outline-none resize-none"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSave();
            }
            if (e.key === "Escape") {
              setContent(task.content);
              setIsEditing(false);
            }
          }}
          onBlur={handleSave}
          rows={3}
        />
      </div>
    );
  }

  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`group bg-white p-3.5 rounded-xl border border-gray-200 shadow-sm text-sm text-gray-800 hover:border-gray-300 transition-colors flex items-start gap-2 ${snapshot.isDragging ? "shadow-xl rotate-2 ring-1 ring-blue-500/20 z-50" : ""}`}
        >
          <div className="flex-1 whitespace-pre-wrap word-break">{task.content}</div>

          <div className="flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="p-1 text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded"
              aria-label="Edit task"
            >
              <Edit2 className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => actions.deleteTask(task.id)}
              className="p-1 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded"
              aria-label="Delete task"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </Draggable>
  );
}
