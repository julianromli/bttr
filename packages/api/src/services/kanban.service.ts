import { computeCardMoveIds } from "@bttr-saas/shared/kanban";
import { TRPCError } from "@trpc/server";

import { requireFirstRow } from "../lib/require-first-row";
import { kanbanRepo } from "../repositories/kanban.repo";

export const kanbanService = {
  getBoard(userId: string) {
    return kanbanRepo.getBoard(userId);
  },

  async createColumn(userId: string, title: string) {
    const inserted = await kanbanRepo.insertColumn(userId, title);
    const column = requireFirstRow(inserted, "INTERNAL_SERVER_ERROR", "Failed to create column");

    return {
      id: column.id,
      title: column.title,
      position: column.position,
      tasks: [],
    };
  },

  async updateColumn(userId: string, id: string, title: string) {
    await kanbanRepo.findColumnForUser(userId, id);
    const updated = await kanbanRepo.updateColumnTitle(userId, id, title);
    const column = requireFirstRow(updated, "NOT_FOUND", "Column not found");

    return {
      id: column.id,
      title: column.title,
      position: column.position,
    };
  },

  async deleteColumn(userId: string, id: string) {
    await kanbanRepo.findColumnForUser(userId, id);
    await kanbanRepo.deleteColumn(userId, id);
    return { success: true as const };
  },

  async reorderColumns(userId: string, columnIds: string[]) {
    await kanbanRepo.reorderColumns(userId, columnIds);
    return { success: true as const };
  },

  async createCard(userId: string, columnId: string, content: string) {
    await kanbanRepo.findColumnForUser(userId, columnId);
    const inserted = await kanbanRepo.insertCard(userId, columnId, content);
    const card = requireFirstRow(inserted, "INTERNAL_SERVER_ERROR", "Failed to create card");

    return {
      id: card.id,
      content: card.content,
      position: card.position,
    };
  },

  async updateCard(userId: string, id: string, content: string) {
    await kanbanRepo.findCardForUser(userId, id);
    const updated = await kanbanRepo.updateCardContent(userId, id, content);
    const card = requireFirstRow(updated, "NOT_FOUND", "Card not found");

    return {
      id: card.id,
      content: card.content,
      position: card.position,
    };
  },

  deleteCard(userId: string, id: string) {
    return kanbanRepo.deleteCard(userId, id).then(() => ({ success: true as const }));
  },

  async moveCard(
    userId: string,
    input: {
      cardId: string;
      sourceColumnId: string;
      destColumnId: string;
      destIndex: number;
    },
  ) {
    const card = await kanbanRepo.findCardForUser(userId, input.cardId);

    if (card.columnId !== input.sourceColumnId) {
      throw new TRPCError({ code: "BAD_REQUEST", message: "Card source mismatch" });
    }

    await kanbanRepo.findColumnForUser(userId, input.sourceColumnId);
    await kanbanRepo.findColumnForUser(userId, input.destColumnId);

    const sourceCards = await kanbanRepo.getCardsInColumn(input.sourceColumnId);
    const sourceIds = sourceCards.map((sourceCard) => sourceCard.id);

    if (input.sourceColumnId === input.destColumnId) {
      const moveResult = computeCardMoveIds(
        sourceIds,
        sourceIds,
        input.cardId,
        input.sourceColumnId,
        input.destColumnId,
        input.destIndex,
      );

      if (!moveResult) {
        throw new TRPCError({ code: "BAD_REQUEST", message: "Card not in source column" });
      }

      await kanbanRepo.reindexColumnCards(input.sourceColumnId, moveResult.sourceCardIds);
      return { success: true as const };
    }

    const destCards = await kanbanRepo.getCardsInColumn(input.destColumnId);
    const destIds = destCards.map((destCard) => destCard.id);

    const moveResult = computeCardMoveIds(
      sourceIds,
      destIds,
      input.cardId,
      input.sourceColumnId,
      input.destColumnId,
      input.destIndex,
    );

    if (!moveResult) {
      throw new TRPCError({ code: "BAD_REQUEST", message: "Card not in source column" });
    }

    await kanbanRepo.moveCardBetweenColumns(
      input.sourceColumnId,
      input.destColumnId,
      moveResult.sourceCardIds,
      moveResult.destCardIds,
    );

    return { success: true as const };
  },
};
