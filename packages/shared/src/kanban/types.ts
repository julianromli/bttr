export type KanbanTask = {
  id: string;
  content: string;
  position: number;
};

export type KanbanColumn = {
  id: string;
  title: string;
  position: number;
  tasks: KanbanTask[];
};

export type KanbanBoard = {
  columns: KanbanColumn[];
};

export type ColumnView = {
  id: string;
  title: string;
  tasks: Pick<KanbanTask, "id" | "content">[];
};
