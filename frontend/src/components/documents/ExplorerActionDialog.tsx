"use client";

import { useState, type FormEvent } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Button } from "@/components/ui/Button";
import type { Folder, LumiDocument } from "@/types";

export type ExplorerDialogAction =
  | { type: "rename-folder"; folder: Folder }
  | { type: "move-folder"; folder: Folder }
  | { type: "color-folder"; folder: Folder }
  | { type: "delete-folder"; folder: Folder }
  | { type: "folder-details"; folder: Folder }
  | { type: "move-document"; document: LumiDocument };

interface ExplorerActionDialogProps {
  action: ExplorerDialogAction;
  folders: Folder[];
  documents: LumiDocument[];
  onClose: () => void;
  onRenameFolder: (folderId: string, name: string) => Promise<void>;
  onMoveFolder: (folderId: string, parentId: string | null) => Promise<void>;
  onMoveDocument: (
    documentId: string,
    folderId: string | null,
  ) => Promise<void>;
  onColorFolder: (folderId: string, color: string) => void;
  onDeleteFolder: (folderId: string) => Promise<void>;
}

const COLOR_PALETTE = [
  { name: "Rosa", value: "#EC4899" },
  { name: "Verde", value: "#22C55E" },
  { name: "Azul", value: "#3B82F6" },
  { name: "Naranja", value: "#F97316" },
  { name: "Rojo", value: "#EF4444" },
  { name: "Violeta", value: "#8B5CF6" },
  { name: "Lila", value: "#A78BFA" },
  { name: "Gris", value: "#94A3B8" },
];

function descendantsOf(folderId: string, folders: Folder[]): Set<string> {
  const descendants = new Set([folderId]);
  let parents = [folderId];
  while (parents.length > 0) {
    parents = folders
      .filter((folder) => folder.parentId && parents.includes(folder.parentId))
      .map((folder) => folder.id);
    parents.forEach((id) => descendants.add(id));
  }
  return descendants;
}

function folderPath(folder: Folder, folders: Folder[]): string {
  const names = [folder.name];
  let parent = folders.find((item) => item.id === folder.parentId);
  while (parent) {
    names.unshift(parent.name);
    parent = folders.find((item) => item.id === parent?.parentId);
  }
  return names.join(" / ");
}

export function ExplorerActionDialog({
  action,
  folders,
  documents,
  onClose,
  onRenameFolder,
  onMoveFolder,
  onMoveDocument,
  onColorFolder,
  onDeleteFolder,
}: ExplorerActionDialogProps) {
  const [name, setName] = useState(
    action.type === "rename-folder" ? action.folder.name : "",
  );
  const [color, setColor] = useState(
    action.type === "color-folder"
      ? action.folder.color
      : COLOR_PALETTE[5].value,
  );
  const [destinationId, setDestinationId] = useState(
    action.type === "move-folder"
      ? (action.folder.parentId ?? "")
      : action.type === "move-document"
        ? (action.document.folderId ?? "")
        : "",
  );
  const [acknowledged, setAcknowledged] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  const folder = "folder" in action ? action.folder : null;
  const subtree = folder
    ? descendantsOf(folder.id, folders)
    : new Set<string>();
  const subtreeFolders = folder ? [...subtree].length : 0;
  const subtreeDocuments = folder
    ? documents.filter(
        (document) => document.folderId && subtree.has(document.folderId),
      ).length
    : 0;
  const invalidDestinations =
    action.type === "move-folder"
      ? descendantsOf(action.folder.id, folders)
      : new Set<string>();
  const destinationFolders = folders
    .filter((item) => !invalidDestinations.has(item.id))
    .sort((left, right) =>
      folderPath(left, folders).localeCompare(folderPath(right, folders), "es"),
    );

  const title = {
    "rename-folder": "Renombrar carpeta",
    "move-folder": "Mover carpeta",
    "color-folder": "Personalizar color",
    "delete-folder": "Eliminar carpeta",
    "folder-details": "Detalles de la carpeta",
    "move-document": "Mover documento",
  }[action.type];

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const currentAction = action;
    setIsSaving(true);
    setError("");
    try {
      if (currentAction.type === "rename-folder") {
        await onRenameFolder(currentAction.folder.id, name.trim());
      } else if (currentAction.type === "move-folder") {
        await onMoveFolder(currentAction.folder.id, destinationId || null);
      } else if (currentAction.type === "move-document") {
        await onMoveDocument(currentAction.document.id, destinationId || null);
      } else if (currentAction.type === "color-folder") {
        onColorFolder(currentAction.folder.id, color);
      } else if (currentAction.type === "delete-folder") {
        await onDeleteFolder(currentAction.folder.id);
      }
      onClose();
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "No se pudo completar la acción.",
      );
    } finally {
      setIsSaving(false);
    }
  }

  const isDetails = action.type === "folder-details";
  const isDelete = action.type === "delete-folder";
  const isColor = action.type === "color-folder";
  const isMove =
    action.type === "move-folder" || action.type === "move-document";

  return (
    <Dialog.Root
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-slate-950/40" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 max-h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-lg border border-[#C5D2E7] bg-white p-5 text-[#14203C] shadow-xl">
          <Dialog.Title className="text-lg font-semibold">{title}</Dialog.Title>
          <Dialog.Description className="mt-1 wrap-break-word text-sm text-slate-600">
            {isDetails
              ? action.folder.name
              : isDelete
                ? "Esta acción es permanente y no se puede deshacer."
                : "Actualizá la organización de tus documentos."}
          </Dialog.Description>

          {isDetails ? (
            <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-4 gap-y-3 text-sm">
              <dt className="font-medium">Carpetas incluidas</dt>
              <dd>{subtreeFolders}</dd>
              <dt className="font-medium">Documentos incluidos</dt>
              <dd>{subtreeDocuments}</dd>
              <dt className="font-medium">Ubicación</dt>
              <dd className="wrap-break-word text-slate-600">
                {folder?.parentId
                  ? folderPath(
                      folders.find((item) => item.id === folder.parentId) ??
                        folder,
                      folders,
                    )
                  : "Mis documentos"}
              </dd>
              <dt className="font-medium">Color</dt>
              <dd className="flex items-center gap-2">
                <span
                  className="size-4 rounded-sm border border-black/10"
                  style={{ backgroundColor: folder?.color }}
                />
                {COLOR_PALETTE.find((item) => item.value === folder?.color)
                  ?.name ?? folder?.color}
              </dd>
            </dl>
          ) : (
            <form
              onSubmit={(event) => void handleSubmit(event)}
              className="mt-5 space-y-4"
            >
              {action.type === "rename-folder" && (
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
              )}

              {isMove && (
                <label className="block space-y-2 text-sm font-medium">
                  <span>Carpeta destino</span>
                  <select
                    autoFocus
                    value={destinationId}
                    onChange={(event) => setDestinationId(event.target.value)}
                    className="min-h-11 w-full rounded-md border border-[#C5D2E7] bg-white px-3 text-sm outline-none focus:border-[#6360ED] focus:ring-2 focus:ring-[#6360ED]/20"
                  >
                    <option value="">Mis documentos</option>
                    {destinationFolders.map((item) => (
                      <option key={item.id} value={item.id}>
                        {folderPath(item, folders)}
                      </option>
                    ))}
                  </select>
                </label>
              )}

              {isColor && (
                <fieldset>
                  <legend className="mb-3 text-sm font-semibold">
                    Elegí un color
                  </legend>
                  <div className="flex flex-wrap gap-3">
                    {COLOR_PALETTE.map((item) => (
                      <button
                        key={item.value}
                        type="button"
                        title={item.name}
                        aria-label={`Elegir color ${item.name}`}
                        aria-pressed={color === item.value}
                        onClick={() => setColor(item.value)}
                        className={`grid size-9 place-items-center rounded-full ${color === item.value ? "ring-2 ring-slate-900 ring-offset-2" : "hover:opacity-80"}`}
                        style={{ backgroundColor: item.value }}
                      >
                        {color === item.value && (
                          <span
                            aria-hidden="true"
                            className="font-bold text-white"
                          >
                            ✓
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                </fieldset>
              )}

              {isDelete && (
                <div className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-800">
                  <p>
                    Se eliminarán permanentemente{" "}
                    <strong>{subtreeFolders}</strong> carpetas y todos los
                    documentos que contengan.
                  </p>
                  <label className="mt-3 flex items-start gap-2">
                    <input
                      type="checkbox"
                      checked={acknowledged}
                      onChange={(event) =>
                        setAcknowledged(event.target.checked)
                      }
                      className="mt-0.5 accent-red-700"
                    />
                    <span>
                      Entiendo que también se borrará todo el contenido de las
                      subcarpetas.
                    </span>
                  </label>
                </div>
              )}

              {error && (
                <p role="alert" className="text-sm text-red-700">
                  {error}
                </p>
              )}
              <div className="flex justify-end gap-2">
                <Button
                  type="button"
                  variant="lumi-outline"
                  onClick={onClose}
                  disabled={isSaving}
                >
                  Cancelar
                </Button>
                <Button
                  type="submit"
                  variant="lumi-primary"
                  disabled={
                    isSaving ||
                    (action.type === "rename-folder" && !name.trim()) ||
                    (isDelete && !acknowledged)
                  }
                  className={
                    isDelete
                      ? "bg-red-600 hover:bg-red-700 active:bg-red-800"
                      : ""
                  }
                >
                  {isSaving
                    ? "Guardando..."
                    : isDelete
                      ? "Eliminar todo"
                      : action.type === "rename-folder"
                        ? "Guardar"
                        : isMove
                          ? "Mover"
                          : "Aplicar color"}
                </Button>
              </div>
            </form>
          )}

          {isDetails && (
            <div className="mt-6 flex justify-end">
              <Button variant="lumi-outline" onClick={onClose}>
                Cerrar
              </Button>
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
