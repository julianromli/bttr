import type { KanbanBoard } from "./types";

export function applyColumnReorder(board: KanbanBoard, columnIds: string[]): KanbanBoard {
  const columnMap = new Map(board.columns.map((column) => [column.id, column]));
  return {
    columns: columnIds.flatMap((columnId, index) => {
      const column = columnMap.get(columnId);
      return column ? [{ ...column, position: index }] : [];
    }),
  };
}

export function applyTaskMove(
  board: KanbanBoard,
  sourceColumnId: string,
  destColumnId: string,
  sourceIndex: number,
  destIndex: number,
): KanbanBoard {
  const sourceColIndex = board.columns.findIndex((column) => column.id === sourceColumnId);
  const destColIndex = board.columns.findIndex((column) => column.id === destColumnId);

  if (sourceColIndex === -1 || destColIndex === -1) return board;

  const sourceCol = board.columns[sourceColIndex];
  const destCol = board.columns[destColIndex];

  if (!sourceCol || !destCol) return board;

  if (sourceColumnId === destColumnId) {
    const newTasks = Array.from(sourceCol.tasks);
    const [removed] = newTasks.splice(sourceIndex, 1);
    if (!removed) return board;
    newTasks.splice(destIndex, 0, removed);

    const newColumns = [...board.columns];
    newColumns[sourceColIndex] = { ...sourceCol, tasks: newTasks };
    return { columns: newColumns };
  }

  const sourceTasks = Array.from(sourceCol.tasks);
  const [removed] = sourceTasks.splice(sourceIndex, 1);
  if (!removed) return board;
  const destTasks = Array.from(destCol.tasks);
  destTasks.splice(destIndex, 0, removed);

  const newColumns = [...board.columns];
  newColumns[sourceColIndex] = { ...sourceCol, tasks: sourceTasks };
  newColumns[destColIndex] = { ...destCol, tasks: destTasks };
  return { columns: newColumns };
}

export type CardMoveResult = {
  sourceColumnId: string;
  sourceCardIds: string[];
  destColumnId: string;
  destCardIds: string[];
};

export function computeCardMoveIds(
  sourceIds: string[],
  destIds: string[],
  cardId: string,
  sourceColumnId: string,
  destColumnId: string,
  destIndex: number,
): CardMoveResult | null {
  const movingIndex = sourceIds.indexOf(cardId);
  if (movingIndex === -1) return null;

  if (sourceColumnId === destColumnId) {
    const reorderedIds = [...sourceIds];
    reorderedIds.splice(movingIndex, 1);
    reorderedIds.splice(destIndex, 0, cardId);
    return {
      sourceColumnId,
      sourceCardIds: reorderedIds,
      destColumnId,
      destCardIds: reorderedIds,
    };
  }

  const nextSourceIds = sourceIds.filter((id) => id !== cardId);
  const nextDestIds = [...destIds];
  nextDestIds.splice(destIndex, 0, cardId);

  return {
    sourceColumnId,
    sourceCardIds: nextSourceIds,
    destColumnId,
    destCardIds: nextDestIds,
  };
}
