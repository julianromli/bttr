import { MAX_CARD_CONTENT_LENGTH, MAX_COLUMN_TITLE_LENGTH } from "@bttr-saas/shared/kanban";
import { z } from "zod";

export const columnTitleSchema = z.string().trim().min(1).max(MAX_COLUMN_TITLE_LENGTH);
export const cardContentSchema = z.string().trim().min(1).max(MAX_CARD_CONTENT_LENGTH);

export const createColumnInputSchema = z.object({ title: columnTitleSchema });
export const updateColumnInputSchema = z.object({
  id: z.string(),
  title: columnTitleSchema,
});
export const deleteColumnInputSchema = z.object({ id: z.string() });
export const reorderColumnsInputSchema = z.object({
  columnIds: z.array(z.string()).min(1),
});
export const createCardInputSchema = z.object({
  columnId: z.string(),
  content: cardContentSchema,
});
export const updateCardInputSchema = z.object({
  id: z.string(),
  content: cardContentSchema,
});
export const deleteCardInputSchema = z.object({ id: z.string() });
export const moveCardInputSchema = z.object({
  cardId: z.string(),
  sourceColumnId: z.string(),
  destColumnId: z.string(),
  destIndex: z.number().int().min(0),
});
