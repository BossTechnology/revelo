"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { closeBatch, moveTask } from "@/lib/relevo/actions";

type Row = {
  id: string;
  key: string;
  title: string;
  typeLabel: string;
  doneWhen: string | null;
  evidence: string[];
  batch: boolean;
};

export function ClosableList({
  projectKey,
  canEdit,
  rows,
}: {
  projectKey: string;
  canEdit: boolean;
  rows: Row[];
}) {
  const [selected, setSelected] = useState<string[]>([]);
  const [pending, start] = useTransition();
  const marked = selected.filter((id) => rows.some((r) => r.id === id));
  const run = (
    fn: () => Promise<{ ok: true } | { ok: false; error: string }>,
  ) =>
    start(async () => {
      const r = await fn();
      if (r.ok) setSelected([]);
      else toast.error(r.error);
    });

  if (rows.length === 0)
    return (
      <p className="px-5 py-4 text-sm text-muted-foreground">
        Nada con evidencia de haberse hecho.
      </p>
    );
  return (
    <div className="flex flex-col gap-3 px-5 py-4">
      {canEdit && rows.some((r) => r.batch) && (
        <Button
          type="button"
          size="sm"
          className="w-fit"
          disabled={pending || marked.length === 0}
          onClick={() => run(() => closeBatch({ taskIds: marked, projectKey }))}
        >
          Cerrar marcadas ({marked.length})
        </Button>
      )}
      <ul className="flex flex-col gap-2">
        {rows.map((r) => (
          <li
            key={r.id}
            aria-label={r.key}
            className="flex gap-2 rounded-md border px-3 py-2 text-sm"
          >
            {canEdit && r.batch && (
              <input
                type="checkbox"
                aria-label={`Marcar ${r.key}`}
                checked={marked.includes(r.id)}
                onChange={(e) =>
                  setSelected(
                    e.target.checked
                      ? [...marked, r.id]
                      : marked.filter((id) => id !== r.id),
                  )
                }
                className="mt-1 self-start"
              />
            )}
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <Link
                href={`/p/${projectKey}/t/${r.key}`}
                className="hover:underline"
              >
                <span className="font-mono font-semibold">{r.key}</span>{" "}
                {r.title}
              </Link>
              <span className="text-xs text-muted-foreground">
                {r.typeLabel} · {r.evidence.join(" · ")}
              </span>
              <span className="line-clamp-4 text-xs whitespace-pre-line">
                {r.doneWhen ?? "Sin «Hecho cuando»: ábrela antes de cerrar."}
              </span>
            </div>
            {canEdit && !r.batch && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={pending}
                aria-label={`Cerrar ${r.key}`}
                onClick={() =>
                  run(() =>
                    moveTask({
                      taskId: r.id,
                      projectKey,
                      status: "terminado",
                    }),
                  )
                }
              >
                Cerrar
              </Button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
