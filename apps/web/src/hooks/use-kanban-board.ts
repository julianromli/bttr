import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { DropResult } from "@hello-pangea/dnd";
import {
  applyColumnReorder,
  applyTaskMove,
  type ColumnView,
  type KanbanBoard,
} from "@bttr-saas/shared/kanban";

import { useTRPC } from "@/utils/trpc";

export type KanbanBoardActions = {
  createColumn: (title: string) => void;
  updateColumnTitle: (colId: string, title: string) => void;
  deleteColumn: (colId: string) => void;
  addTask: (colId: string, content: string) => void;
  updateTask: (colId: string, taskId: string, content: string) => void;
  deleteTask: (taskId: string) => void;
  onDragEnd: (result: DropResult) => void;
};

export function useKanbanBoard() {
  const trpc = useTRPC();
  const queryClient = useQueryClient();
  const boardQueryKey = trpc.kanban.getBoard.queryKey();

  const boardQuery = useQuery(trpc.kanban.getBoard.queryOptions());

  const getBoardSnapshot = () => queryClient.getQueryData<KanbanBoard>(boardQueryKey);

  const mutateBoard = async <T>(
    updater: (board: KanbanBoard) => KanbanBoard,
    mutation: () => Promise<T>,
  ) => {
    await queryClient.cancelQueries({ queryKey: boardQueryKey });
    const previous = getBoardSnapshot();

    if (previous) {
      queryClient.setQueryData(boardQueryKey, updater(previous));
    }

    try {
      await mutation();
    } catch {
      if (previous) {
        queryClient.setQueryData(boardQueryKey, previous);
      }
    } finally {
      await queryClient.invalidateQueries({ queryKey: boardQueryKey });
    }
  };

  const createColumnMutation = useMutation(trpc.kanban.createColumn.mutationOptions());
  const updateColumnMutation = useMutation(trpc.kanban.updateColumn.mutationOptions());
  const deleteColumnMutation = useMutation(trpc.kanban.deleteColumn.mutationOptions());
  const reorderColumnsMutation = useMutation(trpc.kanban.reorderColumns.mutationOptions());
  const createCardMutation = useMutation(trpc.kanban.createCard.mutationOptions());
  const updateCardMutation = useMutation(trpc.kanban.updateCard.mutationOptions());
  const deleteCardMutation = useMutation(trpc.kanban.deleteCard.mutationOptions());
  const moveCardMutation = useMutation(trpc.kanban.moveCard.mutationOptions());

  const columns: ColumnView[] =
    boardQuery.data?.columns.map((column) => ({
      id: column.id,
      title: column.title,
      tasks: column.tasks.map((task) => ({
        id: task.id,
        content: task.content,
      })),
    })) ?? [];

  const onDragEnd = (result: DropResult) => {
    const { destination, source, type, draggableId } = result;
    const board = getBoardSnapshot();

    if (!destination || !board) return;

    if (destination.droppableId === source.droppableId && destination.index === source.index) {
      return;
    }

    if (type === "column") {
      const columnIds = Array.from(board.columns.map((column) => column.id));
      const [removed] = columnIds.splice(source.index, 1);
      columnIds.splice(destination.index, 0, removed!);

      void mutateBoard(
        (current) => applyColumnReorder(current, columnIds),
        () => reorderColumnsMutation.mutateAsync({ columnIds }),
      );
      return;
    }

    void mutateBoard(
      (current) =>
        applyTaskMove(
          current,
          source.droppableId,
          destination.droppableId,
          source.index,
          destination.index,
        ),
      () =>
        moveCardMutation.mutateAsync({
          cardId: draggableId,
          sourceColumnId: source.droppableId,
          destColumnId: destination.droppableId,
          destIndex: destination.index,
        }),
    );
  };

  const actions: KanbanBoardActions = {
    createColumn: (title) => {
      void mutateBoard(
        (board) => ({
          columns: [
            ...board.columns,
            {
              id: `temp-col-${crypto.randomUUID()}`,
              title,
              position: board.columns.length,
              tasks: [],
            },
          ],
        }),
        () => createColumnMutation.mutateAsync({ title }),
      );
    },

    updateColumnTitle: (colId, newTitle) => {
      void mutateBoard(
        (board) => ({
          columns: board.columns.map((column) =>
            column.id === colId ? { ...column, title: newTitle } : column,
          ),
        }),
        () => updateColumnMutation.mutateAsync({ id: colId, title: newTitle }),
      );
    },

    deleteColumn: (colId) => {
      void mutateBoard(
        (board) => ({
          columns: board.columns.filter((column) => column.id !== colId),
        }),
        () => deleteColumnMutation.mutateAsync({ id: colId }),
      );
    },

    addTask: (colId, content) => {
      void mutateBoard(
        (board) => ({
          columns: board.columns.map((column) =>
            column.id === colId
              ? {
                  ...column,
                  tasks: [
                    ...column.tasks,
                    {
                      id: `temp-task-${crypto.randomUUID()}`,
                      content,
                      position: column.tasks.length,
                    },
                  ],
                }
              : column,
          ),
        }),
        () => createCardMutation.mutateAsync({ columnId: colId, content }),
      );
    },

    updateTask: (colId, taskId, newContent) => {
      void mutateBoard(
        (board) => ({
          columns: board.columns.map((column) =>
            column.id === colId
              ? {
                  ...column,
                  tasks: column.tasks.map((task) =>
                    task.id === taskId ? { ...task, content: newContent } : task,
                  ),
                }
              : column,
          ),
        }),
        () => updateCardMutation.mutateAsync({ id: taskId, content: newContent }),
      );
    },

    deleteTask: (taskId) => {
      void mutateBoard(
        (board) => ({
          columns: board.columns.map((column) => ({
            ...column,
            tasks: column.tasks.filter((task) => task.id !== taskId),
          })),
        }),
        () => deleteCardMutation.mutateAsync({ id: taskId }),
      );
    },

    onDragEnd,
  };

  return {
    columns,
    actions,
    meta: {
      isLoading: boardQuery.isLoading,
      isError: boardQuery.isError,
    },
  };
}
