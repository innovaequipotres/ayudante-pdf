"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { MoreVertical } from "lucide-react";
import { DeleteDocumentModal } from "@/components/modals/DeleteDocumentModal";
import { DocumentDetailsModal } from "@/components/modals/DocumentDetailsModal";
import { RenameDocumentModal } from "@/components/modals/RenameDocumentModal";
import type { LumiDocument } from "@/types";

interface DocumentActionsMenuProps {
  document: LumiDocument;
  location: string;
  barrierCount?: number;
  onRename: (name: string) => Promise<void>;
  onLoadDetails: () => Promise<LumiDocument>;
  onDownload: () => Promise<void>;
  onDelete: () => Promise<void>;
  onEdit: () => void;
}

export function DocumentActionsMenu({
  document,
  location,
  barrierCount,
  onRename,
  onLoadDetails,
  onDownload,
  onDelete,
  onEdit,
}: DocumentActionsMenuProps) {
  const menuId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isRenameOpen, setIsRenameOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isDetailsLoading, setIsDetailsLoading] = useState(false);
  const [detailsError, setDetailsError] = useState("");
  const [detailsDocument, setDetailsDocument] = useState(document);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadMessage, setDownloadMessage] = useState("");
  const [downloadHasError, setDownloadHasError] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const firstItem =
      rootRef.current?.querySelector<HTMLButtonElement>('[role="menuitem"]');
    firstItem?.focus();

    function handlePointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setIsOpen(false);
    }

    function handleEscape(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    }

    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleEscape);
    return () => {
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  function handleMenuKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const items = Array.from(
      event.currentTarget.querySelectorAll<HTMLButtonElement>(
        '[role="menuitem"]',
      ),
    );
    const currentIndex = items.indexOf(
      window.document.activeElement as HTMLButtonElement,
    );
    let nextIndex = currentIndex;

    if (event.key === "ArrowDown")
      nextIndex = (currentIndex + 1) % items.length;
    else if (event.key === "ArrowUp")
      nextIndex = (currentIndex - 1 + items.length) % items.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = items.length - 1;
    else return;

    event.preventDefault();
    items[nextIndex]?.focus();
  }

  async function showDetails() {
    setIsOpen(false);
    setIsDetailsOpen(true);
    setIsDetailsLoading(true);
    setDetailsError("");
    try {
      setDetailsDocument(await onLoadDetails());
    } catch (error) {
      setDetailsError(
        error instanceof Error
          ? error.message
          : "No se pudieron cargar los detalles.",
      );
    } finally {
      setIsDetailsLoading(false);
    }
  }

  async function handleDownload() {
    setIsOpen(false);
    setIsDownloading(true);
    setDownloadMessage("Preparando descarga...");
    setDownloadHasError(false);
    try {
      await onDownload();
      setDownloadMessage("Descarga iniciada.");
    } catch (error) {
      setDownloadHasError(true);
      setDownloadMessage(
        error instanceof Error
          ? error.message
          : "No se pudo descargar el documento.",
      );
    } finally {
      setIsDownloading(false);
    }
  }

  function menuItemClass(danger = false) {
    return `w-full px-3 py-2 text-left text-sm outline-none focus:bg-[#F4F6FC] ${
      danger ? "text-red-600 focus:text-red-700" : "text-[#14203C]"
    }`;
  }

  return (
    <div ref={rootRef} className="relative inline-flex">
      <button
        ref={triggerRef}
        type="button"
        aria-label={`Más acciones de ${document.name}`}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={() => setIsOpen((open) => !open)}
        className="inline-flex size-8 items-center justify-center rounded-md text-[#245DE9] hover:bg-[#E8EDFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#245DE9]"
      >
        <MoreVertical aria-hidden="true" className="size-4" />
      </button>
      {isOpen && (
        <div
          id={menuId}
          role="menu"
          aria-label={`Acciones de ${document.name}`}
          onKeyDown={handleMenuKeyDown}
          className="absolute right-0 top-full z-30 mt-1 w-36 rounded-sm border border-slate-200 bg-white py-1 shadow-lg"
        >
          <button
            role="menuitem"
            type="button"
            className={menuItemClass()}
            onClick={() => {
              setIsOpen(false);
              setIsRenameOpen(true);
            }}
          >
            Renombrar
          </button>
          <button
            role="menuitem"
            type="button"
            className={menuItemClass()}
            onClick={() => void showDetails()}
          >
            Ver detalles
          </button>
          <button
            role="menuitem"
            type="button"
            className={menuItemClass()}
            disabled={isDownloading}
            onClick={() => void handleDownload()}
          >
            {isDownloading ? "Descargando..." : "Descargar"}
          </button>
          <button
            role="menuitem"
            type="button"
            className={menuItemClass(true)}
            onClick={() => {
              setIsOpen(false);
              setIsDeleteOpen(true);
            }}
          >
            Eliminar
          </button>
        </div>
      )}
      {downloadMessage && (
        <p
          role={downloadHasError ? "alert" : "status"}
          className={`absolute right-0 top-full z-40 mt-1 w-64 rounded-md border bg-white p-2 text-xs shadow-lg ${
            downloadHasError
              ? "border-red-200 text-red-700"
              : "border-emerald-200 text-emerald-800"
          }`}
        >
          {downloadMessage}
        </p>
      )}
      <RenameDocumentModal
        document={document}
        open={isRenameOpen}
        onOpenChange={setIsRenameOpen}
        onConfirm={onRename}
      />
      <DeleteDocumentModal
        document={document}
        open={isDeleteOpen}
        onOpenChange={setIsDeleteOpen}
        onConfirm={onDelete}
      />
      <DocumentDetailsModal
        document={detailsDocument}
        location={location}
        barrierCount={barrierCount}
        open={isDetailsOpen}
        isLoading={isDetailsLoading}
        error={detailsError}
        onOpenChange={setIsDetailsOpen}
        onEdit={onEdit}
      />
    </div>
  );
}
