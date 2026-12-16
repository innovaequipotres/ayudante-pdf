"use client";

import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Button } from "@/components/ui/Button";
import type { LumiDocument } from "@/types";

interface DeleteDocumentModalProps {
  document: LumiDocument;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => Promise<void>;
  permanent?: boolean;
}

export function DeleteDocumentModal({
  document,
  open,
  onOpenChange,
  onConfirm,
  permanent = false,
}: DeleteDocumentModalProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState("");

  async function handleDelete() {
    setIsDeleting(true);
    setError("");
    try {
      await onConfirm();
      onOpenChange(false);
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "No se pudo eliminar el documento.",
      );
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-slate-950/40" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 max-h-[90vh] w-[calc(100vw-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-lg border border-[#C5D2E7] bg-white p-5 text-[#14203C] shadow-xl">
          <Dialog.Title className="text-lg font-semibold">
            Eliminar documento
          </Dialog.Title>
          <Dialog.Description className="mt-2 wrap-break-word text-sm text-slate-600">
            {permanent
              ? "¿Querés eliminar permanentemente "
              : "¿Querés quitar "}
            <strong>{document.name}</strong>
            {permanent ? "?" : " de esta lista?"}
          </Dialog.Description>
          {!permanent && (
            <p className="mt-3 text-xs leading-5 text-amber-800">
              Este cambio solo se aplica en esta sesión; el documento puede
              reaparecer al recargar.
            </p>
          )}
          {error && (
            <p role="alert" className="mt-3 text-sm text-red-700">
              {error}
            </p>
          )}
          <div className="mt-5 flex justify-end gap-2">
            <Button
              variant="lumi-outline"
              onClick={() => onOpenChange(false)}
              disabled={isDeleting}
            >
              Cancelar
            </Button>
            <Button
              variant="lumi-primary"
              onClick={() => void handleDelete()}
              disabled={isDeleting}
              className="bg-red-600 hover:bg-red-700 active:bg-red-800"
            >
              {isDeleting ? "Eliminando..." : "Eliminar"}
            </Button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
