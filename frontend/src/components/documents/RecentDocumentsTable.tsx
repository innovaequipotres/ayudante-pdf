"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, FileText } from "lucide-react";
import { Badge, type BadgeVariant } from "@/components/ui/Badge";
import { DocumentActionsMenu } from "@/components/documents/DocumentActionsMenu";
import type { DiagnosticResult, Folder, LumiDocument } from "@/types";

interface RecentDocumentsTableProps {
  documents: LumiDocument[];
  folders: Folder[];
  diagnostics: DiagnosticResult[];
  isLoading: boolean;
  error: string | null;
  onRename: (document: LumiDocument, name: string) => Promise<void>;
  onLoadDetails: (document: LumiDocument) => Promise<LumiDocument>;
  onDownload: (document: LumiDocument) => Promise<void>;
  onDelete: (document: LumiDocument) => Promise<void>;
  onRetry: () => void;
  maxRows?: number;
  barrierHeading?: string;
  emptyMessage?: string;
  onClear?: () => void;
}

const STATUS_VARIANTS: Record<LumiDocument["status"], BadgeVariant> = {
  Analizado: "analizado",
  Adaptado: "adaptado",
  "En edición": "en-edicion",
  Procesando: "Procesando",
  Guardado: "Guardado",
};

export function RecentDocumentsTable({
  documents,
  folders,
  diagnostics,
  isLoading,
  error,
  onRename,
  onLoadDetails,
  onDownload,
  onDelete,
  onRetry,
  maxRows = 4,
  barrierHeading = "Barrera",
  emptyMessage,
  onClear,
}: RecentDocumentsTableProps) {
  const router = useRouter();
  const recentDocuments = documents.slice(0, maxRows);

  if (isLoading) {
    return (
      <div
        role="status"
        className="rounded-lg border border-[#D5DEEF] bg-white px-4 py-8 text-center text-sm text-slate-600"
      >
        Cargando tus documentos...
      </div>
    );
  }

  if (recentDocuments.length === 0) {
    return (
      <div className="rounded-lg border border-[#D5DEEF] bg-white px-4 py-8 text-center">
        {error ? (
          <>
            <p role="alert" className="text-sm text-red-700">
              {error}
            </p>
            <button
              type="button"
              onClick={onRetry}
              className="mt-3 text-sm font-semibold text-[#245DE9] hover:underline"
            >
              Reintentar
            </button>
          </>
        ) : (
          <>
            <p className="text-sm text-slate-600">
              {emptyMessage ??
                "Todavía no tenés documentos. Cargá un PDF para empezar."}
            </p>
            {onClear && (
              <button
                type="button"
                onClick={onClear}
                className="mt-3 text-sm font-semibold text-[#245DE9] hover:underline"
              >
                Limpiar filtros
              </button>
            )}
          </>
        )}
      </div>
    );
  }

  return (
    <div>
      {error && (
        <p role="alert" className="mb-3 text-sm text-red-700">
          {error}
        </p>
      )}
      <div
        role="region"
        aria-label="Tabla de documentos recientes"
        tabIndex={0}
        className="overflow-x-auto rounded-lg border border-[#D5DEEF] bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#245DE9]"
      >
        <table className="w-full min-w-225 table-fixed text-left">
          <colgroup>
            <col className="w-[31%]" />
            <col className="w-[10%]" />
            <col className="w-[18%]" />
            <col className="w-[17%]" />
            <col className="w-[10%]" />
            <col className="w-[7%]" />
            <col className="w-[7%]" />
          </colgroup>
          <thead className="border-b border-[#D5DEEF] bg-white text-[11px] font-semibold text-[#14203C]">
            <tr>
              {[
                "Nombre",
                "Tipo",
                "Fecha",
                "Ubicación",
                "Estado",
                barrierHeading,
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
            {recentDocuments.map((document) => {
              const diagnostic = diagnostics.find(
                (item) => item.documentId === document.id,
              );
              const folder = folders.find(
                (item) => item.id === document.folderId,
              );
              const location =
                folder?.name ??
                (document.folderId
                  ? "Carpeta no disponible"
                  : "Mis documentos");

              return (
                <tr
                  key={document.id}
                  className="h-11.25 transition-colors hover:bg-[#F8FAFF]"
                >
                  <td className="px-3 py-2 pl-4">
                    <Link
                      href={`/editar/${document.id}`}
                      className="flex min-w-0 items-center gap-2 rounded-sm focus-visible:outline-2 focus-visible:outline-[#245DE9]"
                    >
                      <span className="grid size-8 shrink-0 place-items-center rounded-md border border-[#7FA0FF] bg-[#EDF2FF] text-[#245DE9]">
                        <FileText aria-hidden="true" className="size-4" />
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-[11px] font-semibold text-[#14203C]">
                          {document.name}
                        </span>
                        <span className="block text-[10px] text-slate-500">
                          {document.size}
                        </span>
                      </span>
                    </Link>
                  </td>
                  <td className="px-3 py-2 text-[10px] text-[#14203C]">
                    {document.fileType ?? "PDF"}
                  </td>
                  <td className="whitespace-nowrap px-3 py-2 text-[10px] text-[#14203C]">
                    {document.date}
                  </td>
                  <td
                    className="truncate px-3 py-2 text-[10px] text-[#14203C]"
                    title={location}
                  >
                    {location}
                  </td>
                  <td className="px-3 py-2">
                    <Badge
                      variant={STATUS_VARIANTS[document.status]}
                      className="whitespace-nowrap px-2 py-0.5 text-[9px]"
                    >
                      {document.status}
                    </Badge>
                  </td>
                  <td className="px-3 py-2 text-center text-[10px] text-[#14203C]">
                    {diagnostic?.barriers.length ?? "—"}
                  </td>
                  <td className="px-2 py-2">
                    <div className="flex items-center justify-center gap-1">
                      <Link
                        href={`/editar/${document.id}`}
                        aria-label={`Editar ${document.name}`}
                        title="Editar documento"
                        className="inline-flex size-8 items-center justify-center rounded-md text-[#245DE9] hover:bg-[#E8EDFC] focus-visible:outline-2 focus-visible:outline-[#245DE9]"
                      >
                        <Eye aria-hidden="true" className="size-4" />
                      </Link>
                      <DocumentActionsMenu
                        document={document}
                        location={location}
                        barrierCount={diagnostic?.barriers.length}
                        onRename={(name) => onRename(document, name)}
                        onLoadDetails={() => onLoadDetails(document)}
                        onDownload={() => onDownload(document)}
                        onDelete={() => onDelete(document)}
                        onEdit={() => router.push(`/editar/${document.id}`)}
                      />
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
