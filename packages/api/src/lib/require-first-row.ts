import { TRPCError } from "@trpc/server";

export function requireFirstRow<T>(rows: T[], code: TRPCError["code"], message: string): T {
  const row = rows[0];
  if (!row) {
    throw new TRPCError({ code, message });
  }
  return row;
}
