"use client";

import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Button } from "@/components/ui/Button";
import type { LumiDocument } from "@/types";

interface RenameDocumentModalProps {
  document: LumiDocument;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: (name: string) => Promise<void>;
}

export function RenameDocumentModal({
  document,
  open,
  onOpenChange,
  onConfirm,
}: RenameDocumentModalProps) {
  const [name, setName] = useState(document.name);
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanName = name.trim();
    if (!cleanName || cleanName === document.name) return;

    setIsSaving(true);
    setError("");
    try {
      await onConfirm(cleanName);
      onOpenChange(false);
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "No se pudo renombrar el documento.",
      );
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(nextOpen) => {
        if (nextOpen) {
          setName(document.name);
          setError("");
        }
        onOpenChange(nextOpen);
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-slate-950/40" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 max-h-[90vh] w-[calc(100vw-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-lg border border-[#C5D2E7] bg-white p-5 text-[#14203C] shadow-xl">
          <Dialog.Title className="text-lg font-semibold">
            Renombrar
          </Dialog.Title>
          <Dialog.Description className="mt-1 text-sm text-slate-600">
            Ingresá el nuevo nombre del documento.
          </Dialog.Description>
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <label className="block space-y-2 text-sm font-medium">
              <span>Nombre</span>
              <input
                autoFocus
                value={name}
                onChange={(event) => setName(event.target.value)}
                maxLength={200}
                required
                className="min-h-11 w-full rounded-md border border-[#C5D2E7] px-3 text-sm outline-none focus:border-[#6360ED] focus:ring-2 focus:ring-[#6360ED]/20"
              />
            </label>
            {error && (
              <p role="alert" className="text-sm text-red-700">
                {error}
              </p>
            )}
            <div className="flex justify-end gap-2">
              <Button
                variant="lumi-outline"
                onClick={() => onOpenChange(false)}
                disabled={isSaving}
              >
                Cancelar
              </Button>
              <Button
                type="submit"
                variant="lumi-primary"
                disabled={
                  isSaving || !name.trim() || name.trim() === document.name
                }
              >
                {isSaving ? "Guardando..." : "Guardar"}
              </Button>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
