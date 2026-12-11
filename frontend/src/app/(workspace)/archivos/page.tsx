"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ChevronDown,
  ChevronRight,
  FileText,
  Folder as FolderIcon,
  LayoutGrid,
  List,
  Plus,
  Search,
} from "lucide-react";
import {
  ExplorerActionDialog,
  type ExplorerDialogAction,
} from "@/components/documents/ExplorerActionDialog";
import {
  ExplorerActionMenu,
  type ExplorerMenuItem,
} from "@/components/documents/ExplorerActionMenu";
import { DeleteDocumentModal } from "@/components/modals/DeleteDocumentModal";
import { DocumentDetailsModal } from "@/components/modals/DocumentDetailsModal";
import { RenameDocumentModal } from "@/components/modals/RenameDocumentModal";
import CreateGroupModal, {
  type NewGroup,
} from "@/components/modals/CreateGroupModal";
import { Badge, type BadgeVariant } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { api, USE_MOCKS } from "@/services";
import { useLumiStore } from "@/store/useLumiStore";
import type { Folder, LumiDocument } from "@/types";

type ViewMode = "list" | "grid";
type DocumentModalAction = "rename" | "delete" | "details";

interface DocumentSummary {
  barrierCount?: number;
  hasEdits: boolean;
}

const STATUS_VARIANTS: Record<LumiDocument["status"], BadgeVariant> = {
  Analizado: "analizado",
  Adaptado: "adaptado",
  "En edición": "en-edicion",
  Procesando: "Procesando",
  Guardado: "Guardado",
};

function isUuid(value: string): boolean {
  return /^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(value);
}

function normalizeText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("es");
}

function formatFolderDate(value?: string): string {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  const parts = new Intl.DateTimeFormat("es-AR", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((item) => item.type === type)?.value ?? "";
  return `${part("day")} ${part("month").replace(".", "")} ${part("year")} - ${part("hour")}:${part("minute")}`;
}

function folderDescendants(folderId: string, folders: Folder[]): Set<string> {
  const ids = new Set([folderId]);
  let parents = [folderId];
  while (parents.length > 0) {
    parents = folders
      .filter((folder) => folder.parentId && parents.includes(folder.parentId))
      .map((folder) => folder.id);
    parents.forEach((id) => ids.add(id));
  }
  return ids;
}

function folderAncestors(folderId: string | null, folders: Folder[]): Folder[] {
  const path: Folder[] = [];
  const visited = new Set<string>();
  let current = folders.find((folder) => folder.id === folderId);
  while (current && !visited.has(current.id)) {
    visited.add(current.id);
    path.unshift(current);
    current = folders.find((folder) => folder.id === current?.parentId);
  }
  return path;
}

function MisDocumentosContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestedFolderId = searchParams.get("folderId");
  const folders = useLumiStore((state) => state.folders);
  const documents = useLumiStore((state) => state.documents);
  const diagnostics = useLumiStore((state) => state.diagnostics);
  const isLoading = useLumiStore((state) => state.isDocumentsLoading);
  const loadError = useLumiStore((state) => state.documentsError);
  const loadDocuments = useLumiStore((state) => state.loadDocuments);
  const createFolderOnServer = useLumiStore(
    (state) => state.createFolderOnServer,
  );
  const renameFolderOnServer = useLumiStore(
    (state) => state.renameFolderOnServer,
  );
  const setFolderColor = useLumiStore((state) => state.setFolderColor);
  const moveFolderToParent = useLumiStore((state) => state.moveFolderToParent);
  const moveDocumentToFolder = useLumiStore(
    (state) => state.moveDocumentToFolder,
  );
  const deleteDocumentFromLibrary = useLumiStore(
    (state) => state.deleteDocumentFromLibrary,
  );
  const deleteFolderTree = useLumiStore((state) => state.deleteFolderTree);

  const currentFolderId = requestedFolderId;
  const [view, setView] = useState<ViewMode>("list");
  const [search, setSearch] = useState("");
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [folderAction, setFolderAction] = useState<ExplorerDialogAction | null>(
    null,
  );
  const [documentAction, setDocumentAction] = useState<{
    type: DocumentModalAction;
    document: LumiDocument;
  } | null>(null);
  const [summaries, setSummaries] = useState<Record<string, DocumentSummary>>(
    {},
  );
  const [notice, setNotice] = useState("");
  const [errorNotice, setErrorNotice] = useState("");
  const requestedSummaries = useRef(new Set<string>());

  useEffect(() => {
    void loadDocuments();
  }, [loadDocuments]);

  useEffect(() => {
    if (!currentFolderId || isLoading || folders.length === 0) return;
    if (!folders.some((folder) => folder.id === currentFolderId)) {
      router.replace("/archivos", { scroll: false });
    }
  }, [currentFolderId, folders, isLoading, router]);

  useEffect(() => {
    if (USE_MOCKS) return;
    const pending = documents.filter(
      (document) =>
        isUuid(document.id) && !requestedSummaries.current.has(document.id),
    );
    pending.forEach((document) => requestedSummaries.current.add(document.id));
    if (pending.length === 0) return;

    let cancelled = false;
    void Promise.all(
      pending.map(async (document) => {
        const [diagnosis, edits] = await Promise.all([
          api.getDiagnosis(document.id).catch(() => null),
          api.getDocumentEdits(document.id).catch(() => null),
        ]);
        return {
          id: document.id,
          summary: {
            barrierCount: diagnosis?.categories.reduce(
              (total, category) => total + category.barrier_count,
              0,
            ),
            hasEdits: Boolean(
              edits?.edits.length ||
              edits?.observation_states.some(
                (item) => item.state === "applied",
              ),
            ),
          },
        };
      }),
    ).then((results) => {
      if (cancelled) return;
      setSummaries((current) => ({
        ...current,
        ...Object.fromEntries(results.map(({ id, summary }) => [id, summary])),
      }));
    });

    return () => {
      cancelled = true;
    };
  }, [documents]);

  const currentFolder =
    folders.find((folder) => folder.id === currentFolderId) ?? null;
  const breadcrumbs = folderAncestors(currentFolderId, folders);
  const normalizedSearch = normalizeText(search.trim());
  const visibleFolders = folders
    .filter((folder) => folder.parentId === currentFolderId)
    .filter(
      (folder) =>
        !normalizedSearch ||
        normalizeText(folder.name).includes(normalizedSearch),
    )
    .sort((left, right) => left.name.localeCompare(right.name, "es"));
  const visibleDocuments = documents
    .filter((document) => document.folderId === currentFolderId)
    .filter(
      (document) =>
        !normalizedSearch ||
        normalizeText(document.name).includes(normalizedSearch),
    )
    .sort((left, right) => left.name.localeCompare(right.name, "es"));

  const barrierCountFor = (document: LumiDocument) =>
    diagnostics.find((diagnostic) => diagnostic.documentId === document.id)
      ?.barriers.length ?? summaries[document.id]?.barrierCount;

  const displayDocument = (document: LumiDocument): LumiDocument =>
    summaries[document.id]?.hasEdits && document.status === "Analizado"
      ? { ...document, status: "Adaptado" }
      : document;

  function navigateToFolder(folderId: string | null) {
    setSearch("");
    router.push(folderId ? `/archivos?folderId=${folderId}` : "/archivos", {
      scroll: false,
    });
  }

  async function handleCreateFolder(group: NewGroup) {
    const folder = await createFolderOnServer({
      name: group.name,
      color: group.color,
      parentId: currentFolderId,
    });
    setIsCreateOpen(false);
    setNotice(`Se creó la carpeta “${folder.name}”.`);
    setErrorNotice("");
  }

  async function handleDuplicateFolder(source: Folder) {
    const siblings = folders.filter(
      (folder) => folder.parentId === source.parentId,
    );
    const names = new Set(siblings.map((folder) => normalizeText(folder.name)));
    let rootName = `${source.name} (copia)`;
    let suffix = 2;
    while (names.has(normalizeText(rootName))) {
      rootName = `${source.name} (copia ${suffix})`;
      suffix += 1;
    }

    const createdFolderIds: string[] = [];
    try {
      const copyTree = async (
        original: Folder,
        parentId: string | null,
        name: string,
      ): Promise<void> => {
        const copy = await createFolderOnServer({
          name,
          color: original.color,
          parentId,
        });
        createdFolderIds.push(copy.id);
        const children = folders.filter(
          (folder) => folder.parentId === original.id,
        );
        for (const child of children)
          await copyTree(child, copy.id, child.name);
      };
      await copyTree(source, source.parentId, rootName);
      setNotice(
        "Se duplicó la carpeta y su estructura; los documentos no se duplicaron.",
      );
      setErrorNotice("");
    } catch (error) {
      const createdRootId = createdFolderIds[0];
      if (createdRootId)
        await deleteFolderTree(createdRootId).catch(() => undefined);
      setErrorNotice(
        error instanceof Error
          ? error.message
          : "No se pudo duplicar la carpeta.",
      );
    }
  }

  async function handleMoveFolder(folderId: string, parentId: string | null) {
    await moveFolderToParent(folderId, parentId);
    if (currentFolderId === folderId) navigateToFolder(parentId);
    setNotice("Se movió la carpeta.");
    setErrorNotice("");
  }

  async function handleDeleteFolder(folderId: string) {
    const removed = folderDescendants(folderId, folders);
    const folder = folders.find((item) => item.id === folderId);
    await deleteFolderTree(folderId);
    setFolderAction(null);
    if (currentFolderId && removed.has(currentFolderId)) {
      navigateToFolder(folder?.parentId ?? null);
    }
    setNotice("Se eliminaron la carpeta y todo su contenido.");
    setErrorNotice("");
  }

  function folderMenuItems(folder: Folder): ExplorerMenuItem[] {
    return [
      {
        label: "Renombrar",
        onSelect: () => setFolderAction({ type: "rename-folder", folder }),
      },
      {
        label: "Mover",
        onSelect: () => setFolderAction({ type: "move-folder", folder }),
      },
      {
        label: "Personalizar color",
        onSelect: () => setFolderAction({ type: "color-folder", folder }),
      },
      { label: "Duplicar", onSelect: () => void handleDuplicateFolder(folder) },
      {
        label: "Ver detalles",
        onSelect: () => setFolderAction({ type: "folder-details", folder }),
      },
      {
        label: "Eliminar",
        danger: true,
        onSelect: () => setFolderAction({ type: "delete-folder", folder }),
      },
    ];
  }

  function documentMenuItems(document: LumiDocument): ExplorerMenuItem[] {
    const currentDocument = displayDocument(document);
    const canDownload =
      currentDocument.status === "Adaptado" ||
      currentDocument.status === "En edición";
    return [
      {
        label: "Renombrar",
        onSelect: () =>
          setDocumentAction({ type: "rename", document: currentDocument }),
      },
      {
        label: "Mover",
        onSelect: () =>
          setFolderAction({ type: "move-document", document: currentDocument }),
      },
      {
        label: "Ver detalles",
        onSelect: () =>
          setDocumentAction({ type: "details", document: currentDocument }),
      },
      {
        label: "Descargar",
        disabled: !canDownload,
        onSelect: () => void handleDownload(currentDocument),
      },
      {
        label: "Eliminar",
        danger: true,
        onSelect: () =>
          setDocumentAction({ type: "delete", document: currentDocument }),
      },
    ];
  }

  async function handleDownload(document: LumiDocument) {
    try {
      if (USE_MOCKS || !isUuid(document.id)) {
        throw new Error(
          "La descarga del PDF adaptado requiere un documento procesado por el backend.",
        );
      }
      const savedEdits = await api.getDocumentEdits(document.id);
      if (savedEdits.edits.length === 0) {
        throw new Error(
          "Este documento todavía no tiene cambios adaptados guardados para exportar.",
        );
      }
      const blob = await api.exportPdf(document.id, savedEdits.edits);
      const url = URL.createObjectURL(blob);
      const anchor = window.document.createElement("a");
      anchor.href = url;
      anchor.download = `${document.name.replace(/\.pdf$/i, "")}_adaptado.pdf`;
      anchor.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setNotice("Descarga iniciada.");
      setErrorNotice("");
    } catch (error) {
      setErrorNotice(
        error instanceof Error
          ? error.message
          : "No se pudo descargar el documento.",
      );
    }
  }

  const documentModal = documentAction?.document ?? null;
  const documentLocation = documentModal?.folderId
    ? (folders.find((folder) => folder.id === documentModal.folderId)?.name ??
      "Carpeta no disponible")
    : "Mis documentos";
  const documentBarrierCount = documentModal
    ? barrierCountFor(documentModal)
    : undefined;

  return (
    <main className="min-h-full bg-[#F4F6FC] text-[#14203C]">
      <div className="mx-auto w-full max-w-7xl px-4 pb-8 pt-6 sm:px-6 sm:pt-7">
        <header>
          {breadcrumbs.length === 0 ? (
            <h1 className="text-xl font-medium sm:text-2xl">Mis documentos</h1>
          ) : (
            <nav
              aria-label="Ruta de carpetas"
              className="flex min-w-0 items-center gap-2 text-xl font-medium sm:text-2xl"
            >
              <button
                type="button"
                onClick={() => navigateToFolder(null)}
                className="shrink-0 hover:text-[#6360ED]"
              >
                Mis documentos
              </button>
              {breadcrumbs.map((folder, index) => (
                <span
                  key={folder.id}
                  className="flex min-w-0 items-center gap-2"
                >
                  <ChevronRight
                    aria-hidden="true"
                    className="size-4 shrink-0 text-slate-400"
                  />
                  {index === breadcrumbs.length - 1 ? (
                    <span className="flex min-w-0 items-center gap-1">
                      <span className="truncate">{folder.name}</span>
                      <ExplorerActionMenu
                        label={`Acciones de la carpeta ${folder.name}`}
                        icon={ChevronDown}
                        items={folderMenuItems(folder)}
                      />
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => navigateToFolder(folder.id)}
                      className="truncate hover:text-[#6360ED]"
                    >
                      {folder.name}
                    </button>
                  )}
                </span>
              ))}
            </nav>
          )}
          <p className="mt-1.5 text-xs text-slate-600">
            Accedé a tus documentos y organizalos de la forma que prefieras.
          </p>
        </header>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <div
              className="inline-flex rounded-md border border-[#D5DEEF] bg-white p-0.5"
              role="group"
              aria-label="Selector de vista"
            >
              <button
                type="button"
                aria-label="Vista lista"
                title="Vista lista"
                aria-pressed={view === "list"}
                onClick={() => setView("list")}
                className={`grid size-8 place-items-center rounded-sm ${view === "list" ? "bg-[#6360ED] text-white" : "text-slate-500 hover:bg-slate-100"}`}
              >
                <List aria-hidden="true" className="size-4" />
              </button>
              <button
                type="button"
                aria-label="Vista grilla"
                title="Vista grilla"
                aria-pressed={view === "grid"}
                onClick={() => setView("grid")}
                className={`grid size-8 place-items-center rounded-sm ${view === "grid" ? "bg-[#6360ED] text-white" : "text-slate-500 hover:bg-slate-100"}`}
              >
                <LayoutGrid aria-hidden="true" className="size-4" />
              </button>
            </div>
            <Button
              type="button"
              variant="lumi-primary"
              onClick={() => setIsCreateOpen(true)}
              className="min-h-9 rounded-md px-3 text-xs"
            >
              <Plus aria-hidden="true" className="mr-1 size-4" />
              Añadir una carpeta
            </Button>
          </div>

          <label className="relative w-full sm:max-w-sm">
            <Search
              aria-hidden="true"
              className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#14203C]"
            />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Buscar"
              aria-label="Buscar"
              className="h-9 w-full rounded-md border border-[#D5DEEF] bg-white pl-9 pr-3 text-xs outline-none placeholder:text-[#14203C] focus:border-[#6360ED] focus:ring-2 focus:ring-[#6360ED]/15"
            />
          </label>
        </div>

        {(notice || errorNotice || loadError) && (
          <div
            role={errorNotice || loadError ? "alert" : "status"}
            className={`mt-3 flex items-center justify-between gap-3 rounded-md border px-3 py-2 text-xs ${errorNotice || loadError ? "border-red-200 bg-red-50 text-red-800" : "border-emerald-200 bg-emerald-50 text-emerald-800"}`}
          >
            <span>{errorNotice || loadError || notice}</span>
            {loadError && (
              <button
                type="button"
                onClick={() => void loadDocuments()}
                className="font-semibold underline"
              >
                Reintentar
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setNotice("");
                setErrorNotice("");
              }}
              aria-label="Cerrar aviso"
              className="px-1 text-base leading-none"
            >
              ×
            </button>
          </div>
        )}

        <section
          aria-label="Documentos y carpetas"
          className="mt-3 overflow-hidden rounded-lg border border-[#D5DEEF] bg-white"
        >
          {view === "list" ? (
            <div className="overflow-x-auto">
              <table className="w-full min-w-225 table-fixed text-left">
                <colgroup>
                  <col className="w-[30%]" />
                  <col className="w-[9%]" />
                  <col className="w-[10%]" />
                  <col className="w-[17%]" />
                  <col className="w-[11%]" />
                  <col className="w-[10%]" />
                  <col className="w-[13%]" />
                </colgroup>
                <thead className="border-b border-[#D5DEEF] bg-white text-[10px] font-semibold text-[#14203C]">
                  <tr>
                    {[
                      "Nombre",
                      "Tipo",
                      "Tamaño",
                      "Fecha",
                      "Estado",
                      "Barreras",
                      "Acciones",
                    ].map((heading) => (
                      <th
                        key={heading}
                        scope="col"
                        className="px-3 py-3 first:pl-4 last:pr-4"
                      >
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D5DEEF]">
                  {isLoading ? (
                    <tr>
                      <td
                        colSpan={7}
                        className="px-4 py-10 text-center text-xs text-slate-500"
                        role="status"
                      >
                        Cargando tus documentos...
                      </td>
                    </tr>
                  ) : (
                    <>
                      {visibleFolders.map((folder) => (
                        <tr
                          key={folder.id}
                          className="h-11 transition-colors hover:bg-[#F8FAFF]"
                        >
                          <td className="px-3 py-2 pl-4">
                            <button
                              type="button"
                              onClick={() => navigateToFolder(folder.id)}
                              className="flex min-w-0 items-center gap-2 text-left"
                            >
                              <span
                                className="grid size-7 shrink-0 place-items-center rounded-md border"
                                style={{
                                  color: folder.color,
                                  borderColor: `${folder.color}70`,
                                  backgroundColor: `${folder.color}18`,
                                }}
                              >
                                <FolderIcon
                                  aria-hidden="true"
                                  className="size-4"
                                />
                              </span>
                              <span className="truncate text-[10px] font-medium">
                                {folder.name}
                              </span>
                            </button>
                          </td>
                          <td className="px-3 py-2 text-[10px]">—</td>
                          <td className="px-3 py-2 text-[10px]">—</td>
                          <td className="px-3 py-2 text-[10px]">
                            {formatFolderDate(folder.createdAt)}
                          </td>
                          <td className="px-3 py-2" />
                          <td className="px-3 py-2 text-[10px]" />
                          <td className="px-3 py-2 text-right">
                            <ExplorerActionMenu
                              label={`Acciones de la carpeta ${folder.name}`}
                              items={folderMenuItems(folder)}
                            />
                          </td>
                        </tr>
                      ))}
                      {visibleDocuments.map((originalDocument) => {
                        const document = displayDocument(originalDocument);
                        const count = barrierCountFor(originalDocument);
                        const tableCount =
                          document.status === "Adaptado" || count === 0
                            ? "—"
                            : (count ?? "—");
                        return (
                          <tr
                            key={document.id}
                            className="h-11 transition-colors hover:bg-[#F8FAFF]"
                          >
                            <td className="px-3 py-2 pl-4">
                              <Link
                                href={`/editar/${document.id}`}
                                className="flex min-w-0 items-center gap-2 rounded-sm focus-visible:outline-2 focus-visible:outline-[#245DE9]"
                              >
                                <span className="grid size-7 shrink-0 place-items-center rounded-md border border-[#7FA0FF] bg-[#EDF2FF] text-[#245DE9]">
                                  <FileText
                                    aria-hidden="true"
                                    className="size-4"
                                  />
                                </span>
                                <span className="truncate text-[10px] font-medium">
                                  {document.name}
                                </span>
                              </Link>
                            </td>
                            <td className="px-3 py-2 text-[10px]">
                              {document.fileType ?? "PDF"}
                            </td>
                            <td className="px-3 py-2 text-[10px]">
                              {document.size}
                            </td>
                            <td className="whitespace-nowrap px-3 py-2 text-[10px]">
                              {document.date}
                            </td>
                            <td className="px-3 py-2">
                              <Badge
                                variant={STATUS_VARIANTS[document.status]}
                                className="whitespace-nowrap px-2 py-0.5 text-[9px]"
                              >
                                {document.status}
                              </Badge>
                            </td>
                            <td className="px-3 py-2 text-center text-[10px]">
                              {tableCount}
                            </td>
                            <td className="px-3 py-2 text-right">
                              <ExplorerActionMenu
                                label={`Acciones de ${document.name}`}
                                items={documentMenuItems(originalDocument)}
                              />
                            </td>
                          </tr>
                        );
                      })}
                      {visibleFolders.length + visibleDocuments.length ===
                        0 && (
                        <tr>
                          <td
                            colSpan={7}
                            className="px-4 py-12 text-center text-xs text-slate-500"
                          >
                            {normalizedSearch
                              ? "No hay resultados para esta búsqueda."
                              : currentFolder
                                ? "Esta carpeta está vacía."
                                : "Todavía no tenés carpetas ni documentos."}
                          </td>
                        </tr>
                      )}
                    </>
                  )}
                </tbody>
              </table>
            </div>
          ) : (
            <>
              <div className="border-b border-[#D5DEEF] px-4 py-3 text-[10px] font-semibold">
                Nombre
              </div>
              {isLoading ? (
                <p
                  role="status"
                  className="px-4 py-10 text-center text-xs text-slate-500"
                >
                  Cargando tus documentos...
                </p>
              ) : visibleFolders.length + visibleDocuments.length === 0 ? (
                <p className="px-4 py-12 text-center text-xs text-slate-500">
                  {normalizedSearch
                    ? "No hay resultados para esta búsqueda."
                    : currentFolder
                      ? "Esta carpeta está vacía."
                      : "Todavía no tenés carpetas ni documentos."}
                </p>
              ) : (
                <div className="space-y-2 p-3 sm:p-4">
                  {visibleFolders.length > 0 && (
                    <div className="grid grid-cols-[repeat(auto-fill,minmax(160px,1fr))] gap-2">
                      {visibleFolders.map((folder) => (
                        <div
                          key={folder.id}
                          className="flex h-9 min-w-0 items-center gap-1 rounded-md border border-[#D5DEEF] px-2"
                        >
                          <button
                            type="button"
                            onClick={() => navigateToFolder(folder.id)}
                            className="flex min-w-0 flex-1 items-center gap-2 text-left"
                          >
                            <span
                              className="grid size-5 shrink-0 place-items-center rounded-sm"
                              style={{
                                color: folder.color,
                                backgroundColor: `${folder.color}20`,
                              }}
                            >
                              <FolderIcon
                                aria-hidden="true"
                                className="size-3.5"
                              />
                            </span>
                            <span className="truncate text-[9px] font-semibold">
                              {folder.name}
                            </span>
                          </button>
                          <ExplorerActionMenu
                            label={`Acciones de la carpeta ${folder.name}`}
                            items={folderMenuItems(folder)}
                          />
                        </div>
                      ))}
                    </div>
                  )}
                  {visibleDocuments.length > 0 && (
                    <div className="grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-2">
                      {visibleDocuments.map((originalDocument) => {
                        const document = displayDocument(originalDocument);
                        const count = barrierCountFor(originalDocument);
                        return (
                          <article
                            key={document.id}
                            className="flex min-h-32.5 flex-col overflow-hidden rounded-md border border-[#D5DEEF]"
                          >
                            <div className="flex items-center justify-between px-2 py-1">
                              <span className="grid size-6 place-items-center rounded-sm border border-[#7FA0FF] bg-[#EDF2FF] text-[#245DE9]">
                                <FileText
                                  aria-hidden="true"
                                  className="size-3.5"
                                />
                              </span>
                              <ExplorerActionMenu
                                label={`Acciones de ${document.name}`}
                                items={documentMenuItems(originalDocument)}
                              />
                            </div>
                            <Link
                              href={`/editar/${document.id}`}
                              className="min-h-0 flex-1 px-2 pb-1 text-[9px] font-semibold leading-4 text-[#14203C] hover:text-[#4F46E5]"
                              title={document.name}
                            >
                              <span className="line-clamp-2">
                                {document.name}
                              </span>
                            </Link>
                            <div className="flex items-center justify-between gap-2 px-2 pb-2 text-[8px] text-slate-500">
                              <span className="truncate">{document.date}</span>
                              <span className="shrink-0">{document.size}</span>
                            </div>
                            <div className="flex items-center justify-between gap-2 border-t border-[#D5DEEF] bg-[#F4F6FC] px-2 py-1.5">
                              <Badge
                                variant={STATUS_VARIANTS[document.status]}
                                className="whitespace-nowrap px-2 py-0.5 text-[8px]"
                              >
                                {document.status}
                              </Badge>
                              <span className="shrink-0 text-[8px] text-slate-500">
                                {count === undefined
                                  ? "— barreras"
                                  : `${count} barreras`}
                              </span>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </section>
      </div>

      <CreateGroupModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onCreate={handleCreateFolder}
        showColorPicker
      />
      {folderAction && (
        <ExplorerActionDialog
          key={`${folderAction.type}:${"folder" in folderAction ? folderAction.folder.id : folderAction.document.id}`}
          action={folderAction}
          folders={folders}
          documents={documents}
          onClose={() => setFolderAction(null)}
          onRenameFolder={renameFolderOnServer}
          onMoveFolder={handleMoveFolder}
          onMoveDocument={async (documentId, folderId) => {
            await moveDocumentToFolder(documentId, folderId);
            setNotice("Se movió el documento.");
            setErrorNotice("");
          }}
          onColorFolder={(folderId, color) => {
            setFolderColor(folderId, color);
            setNotice("Se actualizó el color de la carpeta.");
          }}
          onDeleteFolder={handleDeleteFolder}
        />
      )}

      {documentModal && documentAction?.type === "rename" && (
        <RenameDocumentModal
          document={documentModal}
          open
          onOpenChange={(open) => {
            if (!open) setDocumentAction(null);
          }}
          onConfirm={(name) =>
            useLumiStore
              .getState()
              .renameDocumentOnServer(documentModal.id, name)
          }
        />
      )}
      {documentModal && documentAction?.type === "delete" && (
        <DeleteDocumentModal
          document={documentModal}
          open
          permanent
          onOpenChange={(open) => {
            if (!open) setDocumentAction(null);
          }}
          onConfirm={async () => {
            await deleteDocumentFromLibrary(documentModal.id);
            setDocumentAction(null);
          }}
        />
      )}
      {documentModal && documentAction?.type === "details" && (
        <DocumentDetailsModal
          document={documentModal}
          location={documentLocation}
          barrierCount={documentBarrierCount}
          open
          isLoading={false}
          error=""
          onOpenChange={(open) => {
            if (!open) setDocumentAction(null);
          }}
          onEdit={() => router.push(`/editar/${documentModal.id}`)}
        />
      )}
    </main>
  );
}

export default function ArchivosPage() {
  return (
    <Suspense
      fallback={
        <div className="grid min-h-screen place-items-center bg-[#F4F6FC] text-sm text-slate-500">
          Cargando Mis documentos...
        </div>
      }
    >
      <MisDocumentosContent />
    </Suspense>
  );
}
