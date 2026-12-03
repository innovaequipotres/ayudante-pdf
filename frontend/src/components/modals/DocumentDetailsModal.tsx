"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Badge, type BadgeVariant } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import type { LumiDocument } from "@/types";

interface DocumentDetailsModalProps {
  document: LumiDocument;
  location: string;
  barrierCount?: number;
  open: boolean;
  isLoading: boolean;
  error: string;
  onOpenChange: (open: boolean) => void;
  onEdit: () => void;
}

const STATUS_VARIANTS: Record<LumiDocument["status"], BadgeVariant> = {
  Analizado: "analizado",
  Adaptado: "adaptado",
  "En edición": "en-edicion",
  Procesando: "Procesando",
  Guardado: "Guardado",
};

export function DocumentDetailsModal({
  document,
  location,
  barrierCount,
  open,
  isLoading,
  error,
  onOpenChange,
  onEdit,
}: DocumentDetailsModalProps) {
  const details: [string, string][] = [
    ["Nombre", document.name],
    ["Tipo", document.fileType ?? "PDF"],
    ["Tamaño", document.size],
    ["Fecha", document.date],
    ["Ubicación", location],
    ["Barreras", barrierCount === undefined ? "—" : String(barrierCount)],
  ];

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-slate-950/40" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 max-h-[85dvh] w-[calc(100vw-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-lg border border-[#C5D2E7] bg-white p-5 text-[#14203C] shadow-xl">
          <Dialog.Title className="text-lg font-semibold">
            Detalles del documento
          </Dialog.Title>
          <Dialog.Description className="mt-1 wrap-break-word text-sm text-slate-600">
            {document.name}
          </Dialog.Description>
          {isLoading ? (
            <p role="status" className="mt-5 text-sm text-slate-600">
              Cargando detalles...
            </p>
          ) : error ? (
            <p role="alert" className="mt-5 text-sm text-red-700">
              {error}
            </p>
          ) : (
            <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-4 gap-y-3 text-sm">
              {details.map(([label, value]) => (
                <div key={label} className="contents">
                  <dt className="font-medium">{label}</dt>
                  <dd className="min-w-0 wrap-break-word text-slate-600">
                    {value}
                  </dd>
                </div>
              ))}
              <dt className="font-medium">Estado</dt>
              <dd>
                <Badge variant={STATUS_VARIANTS[document.status]}>
                  {document.status}
                </Badge>
              </dd>
            </dl>
          )}
          <div className="mt-6 flex justify-end gap-2">
            <Button variant="lumi-outline" onClick={() => onOpenChange(false)}>
              Cerrar
            </Button>
            <Button
              variant="lumi-primary"
              onClick={onEdit}
              disabled={isLoading}
            >
              Editar documento
            </Button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
