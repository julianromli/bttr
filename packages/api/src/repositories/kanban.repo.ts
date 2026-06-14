import { db } from "@bttr-saas/db";
import { kanbanCard, kanbanColumn } from "@bttr-saas/db/schema/kanban";
import {
  DEFAULT_COLUMN_TITLES,
  POSITION_BEFORE_FIRST,
  type KanbanBoard,
} from "@bttr-saas/shared/kanban";
import { TRPCError } from "@trpc/server";
import { and, asc, eq, max, type SQL } from "drizzle-orm";

async function getUserColumns(userId: string) {
  return db.query.kanbanColumn.findMany({
    where: eq(kanbanColumn.userId, userId),
    orderBy: asc(kanbanColumn.position),
    with: {
      cards: {
        orderBy: asc(kanbanCard.position),
      },
    },
  });
}

function toBoard(columns: Awaited<ReturnType<typeof getUserColumns>>): KanbanBoard {
  return {
    columns: columns.map((column) => ({
      id: column.id,
      title: column.title,
      position: column.position,
      tasks: column.cards.map((card) => ({
        id: card.id,
        content: card.content,
        position: card.position,
      })),
    })),
  };
}

async function getNextPosition(
  table: typeof kanbanColumn | typeof kanbanCard,
  whereClause: SQL,
): Promise<number> {
  const positionResult = await db
    .select({ value: max(table.position) })
    .from(table)
    .where(whereClause);

  const highestPosition = positionResult[0]?.value;
  return (highestPosition ?? POSITION_BEFORE_FIRST) + 1;
}

export const kanbanRepo = {
  async getBoard(userId: string): Promise<KanbanBoard> {
    let columns = await getUserColumns(userId);

    if (columns.length === 0) {
      const values = DEFAULT_COLUMN_TITLES.map((title, position) => ({
        id: crypto.randomUUID(),
        userId,
        title,
        position,
      }));
      await db.insert(kanbanColumn).values(values);
      columns = await getUserColumns(userId);
    }

    return toBoard(columns);
  },

  async findColumnForUser(userId: string, columnId: string) {
    const column = await db.query.kanbanColumn.findFirst({
      where: and(eq(kanbanColumn.id, columnId), eq(kanbanColumn.userId, userId)),
    });

    if (!column) {
      throw new TRPCError({ code: "NOT_FOUND", message: "Column not found" });
    }

    return column;
  },

  async findCardForUser(userId: string, cardId: string) {
    const card = await db.query.kanbanCard.findFirst({
      where: and(eq(kanbanCard.id, cardId), eq(kanbanCard.userId, userId)),
    });

    if (!card) {
      throw new TRPCError({ code: "NOT_FOUND", message: "Card not found" });
    }

    return card;
  },

  async getNextColumnPosition(userId: string) {
    return getNextPosition(kanbanColumn, eq(kanbanColumn.userId, userId));
  },

  async getNextCardPosition(columnId: string) {
    return getNextPosition(kanbanCard, eq(kanbanCard.columnId, columnId));
  },

  async insertColumn(userId: string, title: string) {
    const position = await this.getNextColumnPosition(userId);
    return db
      .insert(kanbanColumn)
      .values({
        id: crypto.randomUUID(),
        userId,
        title,
        position,
      })
      .returning();
  },

  async updateColumnTitle(userId: string, id: string, title: string) {
    return db
      .update(kanbanColumn)
      .set({ title })
      .where(and(eq(kanbanColumn.id, id), eq(kanbanColumn.userId, userId)))
      .returning();
  },

  async deleteColumn(userId: string, id: string) {
    await db
      .delete(kanbanColumn)
      .where(and(eq(kanbanColumn.id, id), eq(kanbanColumn.userId, userId)));
  },

  async reorderColumns(userId: string, columnIds: string[]) {
    const existingColumns = await db.query.kanbanColumn.findMany({
      where: eq(kanbanColumn.userId, userId),
    });

    if (existingColumns.length !== columnIds.length) {
      throw new TRPCError({ code: "BAD_REQUEST", message: "Invalid column order" });
    }

    const existingIds = new Set(existingColumns.map((column) => column.id));
    if (!columnIds.every((id) => existingIds.has(id))) {
      throw new TRPCError({ code: "BAD_REQUEST", message: "Invalid column order" });
    }

    await db.transaction(async (tx) => {
      await Promise.all(
        columnIds.map((columnId, position) =>
          tx
            .update(kanbanColumn)
            .set({ position })
            .where(and(eq(kanbanColumn.id, columnId), eq(kanbanColumn.userId, userId))),
        ),
      );
    });
  },

  async insertCard(userId: string, columnId: string, content: string) {
    const position = await this.getNextCardPosition(columnId);
    return db
      .insert(kanbanCard)
      .values({
        id: crypto.randomUUID(),
        userId,
        columnId,
        content,
        position,
      })
      .returning();
  },

  async updateCardContent(userId: string, id: string, content: string) {
    return db
      .update(kanbanCard)
      .set({ content })
      .where(and(eq(kanbanCard.id, id), eq(kanbanCard.userId, userId)))
      .returning();
  },

  async reindexColumnCards(columnId: string, orderedCardIds: string[]) {
    await db.transaction(async (tx) => {
      await Promise.all(
        orderedCardIds.map((cardId, position) =>
          tx.update(kanbanCard).set({ columnId, position }).where(eq(kanbanCard.id, cardId)),
        ),
      );
    });
  },

  async getCardsInColumn(columnId: string) {
    return db.query.kanbanCard.findMany({
      where: eq(kanbanCard.columnId, columnId),
      orderBy: asc(kanbanCard.position),
    });
  },

  async deleteCard(userId: string, id: string) {
    const card = await this.findCardForUser(userId, id);

    await db.transaction(async (tx) => {
      await tx.delete(kanbanCard).where(and(eq(kanbanCard.id, id), eq(kanbanCard.userId, userId)));

      const remainingCards = await tx.query.kanbanCard.findMany({
        where: eq(kanbanCard.columnId, card.columnId),
        orderBy: asc(kanbanCard.position),
      });

      await Promise.all(
        remainingCards.map((remainingCard, position) =>
          tx.update(kanbanCard).set({ position }).where(eq(kanbanCard.id, remainingCard.id)),
        ),
      );
    });

    return card;
  },

  async moveCardBetweenColumns(
    sourceColumnId: string,
    destColumnId: string,
    sourceCardIds: string[],
    destCardIds: string[],
  ) {
    await db.transaction(async (tx) => {
      await Promise.all(
        sourceCardIds.map((cardId, position) =>
          tx
            .update(kanbanCard)
            .set({ columnId: sourceColumnId, position })
            .where(eq(kanbanCard.id, cardId)),
        ),
      );
      await Promise.all(
        destCardIds.map((cardId, position) =>
          tx
            .update(kanbanCard)
            .set({ columnId: destColumnId, position })
            .where(eq(kanbanCard.id, cardId)),
        ),
      );
    });
  },
};
