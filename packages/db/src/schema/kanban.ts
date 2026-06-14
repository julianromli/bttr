import { relations } from "drizzle-orm";
import { index, integer, pgTable, text, timestamp } from "drizzle-orm/pg-core";

import { user } from "./auth";

export const kanbanColumn = pgTable(
  "kanban_column",
  {
    id: text("id").primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    title: text("title").notNull(),
    position: integer("position").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at")
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (table) => [
    index("kanban_column_userId_idx").on(table.userId),
    index("kanban_column_userId_position_idx").on(table.userId, table.position),
  ],
);

export const kanbanCard = pgTable(
  "kanban_card",
  {
    id: text("id").primaryKey(),
    columnId: text("column_id")
      .notNull()
      .references(() => kanbanColumn.id, { onDelete: "cascade" }),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    content: text("content").notNull(),
    position: integer("position").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at")
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (table) => [
    index("kanban_card_columnId_idx").on(table.columnId),
    index("kanban_card_userId_idx").on(table.userId),
    index("kanban_card_columnId_position_idx").on(table.columnId, table.position),
  ],
);

export const kanbanColumnRelations = relations(kanbanColumn, ({ one, many }) => ({
  user: one(user, {
    fields: [kanbanColumn.userId],
    references: [user.id],
  }),
  cards: many(kanbanCard),
}));

export const kanbanCardRelations = relations(kanbanCard, ({ one }) => ({
  column: one(kanbanColumn, {
    fields: [kanbanCard.columnId],
    references: [kanbanColumn.id],
  }),
  user: one(user, {
    fields: [kanbanCard.userId],
    references: [user.id],
  }),
}));
