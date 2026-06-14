import { useState } from "react";
import { Plus } from "lucide-react";

import { InlineAddForm } from "@/components/inline-edit/inline-edit";

import { useKanbanBoardContext } from "./kanban-board-context";

export function KanbanAddColumn() {
  const { actions } = useKanbanBoardContext();
  const [isAdding, setIsAdding] = useState(false);

  if (isAdding) {
    return (
      <div className="w-[300px] shrink-0">
        <InlineAddForm
          placeholder="Column title..."
          submitLabel="Add List"
          containerClassName="bg-white p-3 rounded-xl border border-gray-200 shadow-sm"
          onSubmit={(title) => {
            actions.createColumn(title);
            setIsAdding(false);
          }}
          onCancel={() => setIsAdding(false)}
        />
      </div>
    );
  }

  return (
    <div className="w-[300px] shrink-0">
      <button
        type="button"
        onClick={() => setIsAdding(true)}
        className="w-full flex items-center gap-2 px-4 py-3 bg-gray-100/50 hover:bg-gray-200/50 text-gray-600 rounded-xl transition-colors font-medium text-sm border border-dashed border-gray-300"
      >
        <Plus className="w-4 h-4" /> Add another list
      </button>
    </div>
  );
}
