import { createFileRoute } from "@tanstack/react-router";

import { KanbanBoard } from "@/components/kanban";

export const Route = createFileRoute("/_auth/dashboard")({
  component: RouteComponent,
});

function RouteComponent() {
  const { session } = Route.useRouteContext();

  return <KanbanBoard userName={session?.user.name} />;
}
