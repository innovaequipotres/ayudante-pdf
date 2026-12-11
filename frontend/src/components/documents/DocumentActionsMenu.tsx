"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { Download, FileText, MoreVertical, Pencil, Trash2 } from "lucide-react";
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

interface MenuPosition {
  top: number;
  left: number;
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
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [menuPosition, setMenuPosition] = useState<MenuPosition | null>(null);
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

    const firstItem = menuRef.current?.querySelector<HTMLButtonElement>(
      '[role="menuitem"]:not(:disabled)',
    );
    firstItem?.focus();

    function updateMenuPosition() {
      const trigger = triggerRef.current;
      const menu = menuRef.current;
      if (!trigger || !menu) return;

      const triggerRect = trigger.getBoundingClientRect();
      const menuRect = menu.getBoundingClientRect();
      const edge = 8;
      const gap = 6;
      const left = Math.max(
        edge,
        Math.min(
          triggerRect.right - menuRect.width,
          window.innerWidth - menuRect.width - edge,
        ),
      );
      const spaceBelow = window.innerHeight - triggerRect.bottom - gap - edge;
      const spaceAbove = triggerRect.top - gap - edge;
      const opensAbove =
        spaceBelow < menuRect.height && spaceAbove > spaceBelow;
      const top = opensAbove
        ? Math.max(edge, triggerRect.top - menuRect.height - gap)
        : Math.min(
            triggerRect.bottom + gap,
            window.innerHeight - menuRect.height - edge,
          );

      setMenuPosition((current) =>
        current?.top === top && current.left === left ? current : { top, left },
      );
    }

    function handlePointerDown(event: PointerEvent) {
      const target = event.target as Node;
      if (
        !rootRef.current?.contains(target) &&
        !menuRef.current?.contains(target)
      ) {
        setIsOpen(false);
      }
    }

    function handleEscape(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    }

    updateMenuPosition();
    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleEscape);
    window.addEventListener("resize", updateMenuPosition);
    window.addEventListener("scroll", updateMenuPosition, true);
    return () => {
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleEscape);
      window.removeEventListener("resize", updateMenuPosition);
      window.removeEventListener("scroll", updateMenuPosition, true);
    };
  }, [isOpen]);

  function handleMenuKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const items = Array.from(
      event.currentTarget.querySelectorAll<HTMLButtonElement>(
        '[role="menuitem"]:not(:disabled)',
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
    return `flex min-h-10 w-full items-center gap-3 rounded-md px-3 text-left text-[13px] outline-none transition-colors focus:bg-[#F4F6FC] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#6360ED] disabled:cursor-not-allowed disabled:opacity-50 ${
      danger ? "text-red-700 focus:bg-red-50" : "text-[#14203C]"
    }`;
  }

  function toggleMenu() {
    if (isOpen) {
      setIsOpen(false);
      return;
    }

    const triggerRect = triggerRef.current?.getBoundingClientRect();
    if (triggerRect) {
      const edge = 8;
      const menuWidth = 208;
      const menuHeight = 180;
      const left = Math.max(
        edge,
        Math.min(
          triggerRect.right - menuWidth,
          window.innerWidth - menuWidth - edge,
        ),
      );
      const opensAbove =
        window.innerHeight - triggerRect.bottom < menuHeight + edge &&
        triggerRect.top > menuHeight + edge;
      const top = opensAbove
        ? triggerRect.top - menuHeight - 6
        : Math.min(
            triggerRect.bottom + 6,
            window.innerHeight - menuHeight - edge,
          );
      setMenuPosition({ top, left });
    }

    setIsOpen(true);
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
        onClick={toggleMenu}
        className="inline-flex size-9 items-center justify-center rounded-md text-[#245DE9] transition-colors hover:bg-[#E8EDFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#245DE9]"
      >
        <MoreVertical aria-hidden="true" className="size-4" />
      </button>
      {isOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            ref={menuRef}
            id={menuId}
            role="menu"
            aria-label={`Acciones de ${document.name}`}
            onKeyDown={handleMenuKeyDown}
            style={{
              top: menuPosition?.top ?? 0,
              left: menuPosition?.left ?? 0,
              zIndex: 1000,
              visibility: menuPosition ? "visible" : "hidden",
            }}
            className="fixed w-52 rounded-lg border border-[#D5DEEF] bg-white p-1.5 text-[#14203C] shadow-[0_12px_32px_rgba(20,32,60,0.18)]"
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
              <Pencil
                aria-hidden="true"
                className="size-4 shrink-0 text-slate-500"
              />
              Renombrar
            </button>
            <button
              role="menuitem"
              type="button"
              className={menuItemClass()}
              onClick={() => void showDetails()}
            >
              <FileText
                aria-hidden="true"
                className="size-4 shrink-0 text-slate-500"
              />
              Ver detalles
            </button>
            <button
              role="menuitem"
              type="button"
              className={menuItemClass()}
              disabled={isDownloading}
              onClick={() => void handleDownload()}
            >
              <Download
                aria-hidden="true"
                className="size-4 shrink-0 text-slate-500"
              />
              {isDownloading ? "Descargando..." : "Descargar"}
            </button>
            <div role="separator" className="my-1 border-t border-[#E8EDF5]" />
            <button
              role="menuitem"
              type="button"
              className={menuItemClass(true)}
              onClick={() => {
                setIsOpen(false);
                setIsDeleteOpen(true);
              }}
            >
              <Trash2 aria-hidden="true" className="size-4 shrink-0" />
              Eliminar
            </button>
          </div>,
          window.document.body,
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
