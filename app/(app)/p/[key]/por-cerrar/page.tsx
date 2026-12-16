import { X } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ClosableList } from "@/components/relevo/closable-list";
import { ClosePanelOnEscape } from "@/components/relevo/task/close-on-escape";
import { TASK_TYPES } from "@/lib/relevo/domain";
import { esCandidata, puedeCerrarEnLote } from "@/lib/relevo/por-cerrar";
import { getBoard, getViewer } from "@/lib/relevo/queries";

export const metadata: Metadata = { title: "Por cerrar · Relevo" };

export default async function PorCerrar({
  params,
}: PageProps<"/p/[key]/por-cerrar">) {
  const projectKey = (await params).key.toUpperCase();
  const [viewer, board] = await Promise.all([
    getViewer(),
    getBoard(projectKey),
  ]);
  if (!viewer || !board) notFound();
  const closeHref = `/p/${projectKey}`;

  return (
    <aside
      aria-label="Por cerrar"
      className="fixed inset-y-0 right-0 z-30 flex w-full flex-col overflow-y-auto border-l bg-card shadow-2xl sm:w-[520px]"
    >
      <ClosePanelOnEscape href={closeHref} />
      <div className="sticky top-0 z-10 flex items-center gap-3 border-b bg-card/95 px-5 py-3 backdrop-blur">
        <h2 className="text-sm font-semibold">Por cerrar</h2>
        <Link
          href={closeHref}
          scroll={false}
          aria-label="Cerrar lista"
          className="ml-auto rounded-md p-1.5 text-muted-foreground hover:bg-secondary"
        >
          <X className="size-4" aria-hidden />
        </Link>
      </div>
      <ClosableList
        projectKey={projectKey}
        canEdit={board.project.editorIds.includes(viewer.userId)}
        rows={board.tasks.filter(esCandidata).map((t) => ({
          id: t.id,
          key: t.key,
          title: t.title,
          typeLabel: TASK_TYPES[t.type].label,
          doneWhen: t.doneWhen,
          evidence: [
            t.closing && `PR #${t.closing.pr} la cierra`,
            t.delivered?.replace(": revisa el «Hecho cuando»", ""),
          ].filter((e) => typeof e === "string"),
          batch: puedeCerrarEnLote(t),
        }))}
      />
    </aside>
  );
}
