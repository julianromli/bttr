import { describe, expect, it } from "vitest";

import { applyColumnReorder, applyTaskMove, computeCardMoveIds } from "./board-updates";
import type { KanbanBoard } from "./types";

const sampleBoard: KanbanBoard = {
  columns: [
    {
      id: "col-1",
      title: "To Do",
      position: 0,
      tasks: [
        { id: "task-1", content: "Task 1", position: 0 },
        { id: "task-2", content: "Task 2", position: 1 },
      ],
    },
    {
      id: "col-2",
      title: "Done",
      position: 1,
      tasks: [{ id: "task-3", content: "Task 3", position: 0 }],
    },
  ],
};

describe("applyColumnReorder", () => {
  it("reorders columns and updates positions", () => {
    const result = applyColumnReorder(sampleBoard, ["col-2", "col-1"]);
    expect(result.columns.map((c) => c.id)).toEqual(["col-2", "col-1"]);
    expect(result.columns[0]?.position).toBe(0);
    expect(result.columns[1]?.position).toBe(1);
  });

  it("skips unknown column ids", () => {
    const result = applyColumnReorder(sampleBoard, ["col-1", "unknown"]);
    expect(result.columns).toHaveLength(1);
    expect(result.columns[0]?.id).toBe("col-1");
  });
});

describe("applyTaskMove", () => {
  it("reorders within the same column", () => {
    const result = applyTaskMove(sampleBoard, "col-1", "col-1", 0, 1);
    const tasks = result.columns[0]?.tasks ?? [];
    expect(tasks.map((t) => t.id)).toEqual(["task-2", "task-1"]);
  });

  it("moves a task across columns", () => {
    const result = applyTaskMove(sampleBoard, "col-1", "col-2", 0, 0);
    expect(result.columns[0]?.tasks.map((t) => t.id)).toEqual(["task-2"]);
    expect(result.columns[1]?.tasks.map((t) => t.id)).toEqual(["task-1", "task-3"]);
  });

  it("returns board unchanged for invalid column ids", () => {
    const result = applyTaskMove(sampleBoard, "missing", "col-1", 0, 0);
    expect(result).toEqual(sampleBoard);
  });
});

describe("computeCardMoveIds", () => {
  it("computes same-column reorder ids", () => {
    const result = computeCardMoveIds(["a", "b", "c"], ["a", "b", "c"], "a", "col-1", "col-1", 2);
    expect(result).toEqual({
      sourceColumnId: "col-1",
      sourceCardIds: ["b", "c", "a"],
      destColumnId: "col-1",
      destCardIds: ["b", "c", "a"],
    });
  });

  it("computes cross-column move ids", () => {
    const result = computeCardMoveIds(["a", "b"], ["x", "y"], "b", "col-1", "col-2", 1);
    expect(result).toEqual({
      sourceColumnId: "col-1",
      sourceCardIds: ["a"],
      destColumnId: "col-2",
      destCardIds: ["x", "b", "y"],
    });
  });

  it("returns null when card is not in source", () => {
    const result = computeCardMoveIds(["a", "b"], [], "z", "col-1", "col-2", 0);
    expect(result).toBeNull();
  });
});
