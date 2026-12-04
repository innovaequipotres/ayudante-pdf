"use client";

import { useEffect, useMemo, useState } from "react";
import {
  HistoryFilters,
  type HistoryDateRange,
} from "@/components/documents/HistoryFilters";
import { Pagination } from "@/components/documents/Pagination";
import { RecentDocumentsTable } from "@/components/documents/RecentDocumentsTable";
import { api, mapDocumentResponseToDocument, USE_MOCKS } from "@/services";
import { useLumiStore } from "@/store/useLumiStore";
import type { LumiDocument } from "@/types";

const PAGE_SIZE = 6;
const DOCUMENT_STATUSES: LumiDocument["status"][] = [
  "Analizado",
  "Adaptado",
  "En edición",
  "Procesando",
  "Guardado",
];

export default function HistorialPage() {
  const documents = useLumiStore((state) => state.documents);
  const folders = useLumiStore((state) => state.folders);
  const diagnostics = useLumiStore((state) => state.diagnostics);
  const isDocumentsLoading = useLumiStore((state) => state.isDocumentsLoading);
  const documentsError = useLumiStore((state) => state.documentsError);
  const loadDocuments = useLumiStore((state) => state.loadDocuments);
  const renameDocumentOnServer = useLumiStore(
    (state) => state.renameDocumentOnServer,
  );
  const removeDocument = useLumiStore((state) => state.removeDocument);
  const [type, setType] = useState("all");
  const [status, setStatus] = useState<"all" | LumiDocument["status"]>("all");
  const [dateRange, setDateRange] = useState<HistoryDateRange>("all");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    if (!USE_MOCKS) void loadDocuments();
  }, [loadDocuments]);

  const types = useMemo(
    () =>
      Array.from(
        new Set(
          documents.map(
            (document) => document.fileType ?? inferType(document.name),
          ),
        ),
      ),
    [documents],
  );

  const filteredDocuments = useMemo(() => {
    const normalizedSearch = normalizeText(search.trim());

    return documents.filter((document) => {
      const folder = folders.find((item) => item.id === document.folderId);
      const location = folder?.name ?? "Mis documentos";
      const documentType = document.fileType ?? inferType(document.name);
      const matchesSearch =
        normalizedSearch.length === 0 ||
        normalizeText(`${document.name} ${location}`).includes(
          normalizedSearch,
        );
      const matchesType = type === "all" || documentType === type;
      const matchesStatus = status === "all" || document.status === status;

      return (
        matchesSearch &&
        matchesType &&
        matchesStatus &&
        matchesDateRange(document.date, dateRange)
      );
    });
  }, [dateRange, documents, folders, search, status, type]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredDocuments.length / PAGE_SIZE),
  );
  const activePage = Math.min(currentPage, totalPages);
  const visibleDocuments = useMemo(
    () =>
      filteredDocuments.slice(
        (activePage - 1) * PAGE_SIZE,
        activePage * PAGE_SIZE,
      ),
    [activePage, filteredDocuments],
  );
  const hasActiveFilters =
    type !== "all" ||
    status !== "all" ||
    dateRange !== "all" ||
    search.length > 0;

  function clearFilters() {
    setType("all");
    setStatus("all");
    setDateRange("all");
    setSearch("");
    setCurrentPage(1);
  }

  function handleTypeChange(value: string) {
    setType(value);
    setCurrentPage(1);
  }

  function handleStatusChange(value: "all" | LumiDocument["status"]) {
    setStatus(value);
    setCurrentPage(1);
  }

  function handleDateRangeChange(value: HistoryDateRange) {
    setDateRange(value);
    setCurrentPage(1);
  }

  function handleSearchChange(value: string) {
    setSearch(value);
    setCurrentPage(1);
  }

  async function handleLoadDetails(document: LumiDocument) {
    if (USE_MOCKS || !isUuid(document.id)) return document;

    const remoteDocument = await api.getDocument(document.id);
    return {
      ...document,
      ...mapDocumentResponseToDocument(remoteDocument),
      status: document.status,
      originalContent: document.originalContent,
      modifiedContent: document.modifiedContent,
    };
  }

  async function handleDownload(document: LumiDocument) {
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
  }

  return (
    <main className="min-h-full bg-[#F4F6FC] text-[#14203C]">
      <div className="mx-auto w-full max-w-7xl px-4 pb-8 pt-6 sm:px-6 sm:pt-7">
        <header>
          <h1 className="text-xl font-medium text-[#14203C] sm:text-2xl">
            Historial
          </h1>
          <p className="mt-1.5 text-xs text-slate-600">
            Revisá todos los documentos que analizaste y sus estados. Podés
            acceder a los detalles, descargar los archivos y volver a editarlos
            si lo necesitás.
          </p>
        </header>

        <HistoryFilters
          type={type}
          types={types}
          status={status}
          statuses={DOCUMENT_STATUSES}
          dateRange={dateRange}
          search={search}
          onTypeChange={handleTypeChange}
          onStatusChange={handleStatusChange}
          onDateRangeChange={handleDateRangeChange}
          onSearchChange={handleSearchChange}
        />

        <section aria-label="Documentos del historial" className="mt-3">
          <RecentDocumentsTable
            documents={visibleDocuments}
            folders={folders}
            diagnostics={diagnostics}
            isLoading={isDocumentsLoading}
            error={documentsError}
            onRename={(document, name) =>
              renameDocumentOnServer(document.id, name)
            }
            onLoadDetails={handleLoadDetails}
            onDownload={handleDownload}
            onDelete={async (document) => removeDocument(document.id)}
            onRetry={() => void loadDocuments()}
            maxRows={PAGE_SIZE}
            barrierHeading="Barreras"
            emptyMessage={
              hasActiveFilters
                ? "No encontramos documentos con esos criterios."
                : undefined
            }
            onClear={hasActiveFilters ? clearFilters : undefined}
          />
        </section>

        <footer className="mt-5 flex flex-col gap-3 text-[11px] text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Mostrando {visibleDocuments.length} de {filteredDocuments.length}{" "}
            archivos
          </p>
          <Pagination
            currentPage={activePage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </footer>
      </div>
    </main>
  );
}

function inferType(name: string): string {
  return name.toLocaleLowerCase("es").endsWith(".pdf") ? "PDF" : "Texto";
}

function normalizeText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("es");
}

function matchesDateRange(dateLabel: string, range: HistoryDateRange): boolean {
  if (range === "all") return true;

  const date = parseSpanishDate(dateLabel);
  if (!date) return false;

  const today = new Date();
  const endDate = new Date(today);
  endDate.setHours(23, 59, 59, 999);

  if (range === "year") {
    const startOfYear = new Date(today.getFullYear(), 0, 1);
    return date >= startOfYear && date <= endDate;
  }

  const startDate = new Date(today);
  startDate.setHours(0, 0, 0, 0);
  startDate.setDate(startDate.getDate() - (Number(range) - 1));
  return date >= startDate && date <= endDate;
}

function parseSpanishDate(value: string): Date | null {
  const normalized = normalizeText(value);
  const match = normalized.match(
    /(\d{1,2})\s+(?:de\s+)?([a-z]+)\s+(?:de\s+)?(\d{4})/,
  );
  if (!match) return null;

  const monthIndexes: Record<string, number> = {
    ene: 0,
    enero: 0,
    feb: 1,
    febrero: 1,
    mar: 2,
    marzo: 2,
    abr: 3,
    abril: 3,
    may: 4,
    mayo: 4,
    jun: 5,
    junio: 5,
    jul: 6,
    julio: 6,
    ago: 7,
    agosto: 7,
    sep: 8,
    set: 8,
    septiembre: 8,
    oct: 9,
    octubre: 9,
    nov: 10,
    noviembre: 10,
    dic: 11,
    diciembre: 11,
  };
  const month = monthIndexes[match[2]];
  if (month === undefined) return null;

  const date = new Date(Number(match[3]), month, Number(match[1]));
  return Number.isNaN(date.getTime()) ? null : date;
}

function isUuid(value: string): boolean {
  return /^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(value);
}
