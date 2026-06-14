export type { KanbanBoard } from "@bttr-saas/shared/kanban";

import {
  createCardInputSchema,
  createColumnInputSchema,
  deleteCardInputSchema,
  deleteColumnInputSchema,
  moveCardInputSchema,
  reorderColumnsInputSchema,
  updateCardInputSchema,
  updateColumnInputSchema,
} from "../schemas/kanban";
import { kanbanService } from "../services/kanban.service";
import { protectedProcedure, router } from "../index";

function getUserId(ctx: { session: { user: { id: string } } }) {
  return ctx.session.user.id;
}

export const kanbanRouter = router({
  getBoard: protectedProcedure.query(({ ctx }) => kanbanService.getBoard(getUserId(ctx))),

  createColumn: protectedProcedure
    .input(createColumnInputSchema)
    .mutation(({ ctx, input }) => kanbanService.createColumn(getUserId(ctx), input.title)),

  updateColumn: protectedProcedure
    .input(updateColumnInputSchema)
    .mutation(({ ctx, input }) =>
      kanbanService.updateColumn(getUserId(ctx), input.id, input.title),
    ),

  deleteColumn: protectedProcedure
    .input(deleteColumnInputSchema)
    .mutation(({ ctx, input }) => kanbanService.deleteColumn(getUserId(ctx), input.id)),

  reorderColumns: protectedProcedure
    .input(reorderColumnsInputSchema)
    .mutation(({ ctx, input }) => kanbanService.reorderColumns(getUserId(ctx), input.columnIds)),

  createCard: protectedProcedure
    .input(createCardInputSchema)
    .mutation(({ ctx, input }) =>
      kanbanService.createCard(getUserId(ctx), input.columnId, input.content),
    ),

  updateCard: protectedProcedure
    .input(updateCardInputSchema)
    .mutation(({ ctx, input }) =>
      kanbanService.updateCard(getUserId(ctx), input.id, input.content),
    ),

  deleteCard: protectedProcedure
    .input(deleteCardInputSchema)
    .mutation(({ ctx, input }) => kanbanService.deleteCard(getUserId(ctx), input.id)),

  moveCard: protectedProcedure
    .input(moveCardInputSchema)
    .mutation(({ ctx, input }) => kanbanService.moveCard(getUserId(ctx), input)),
});
