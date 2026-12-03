"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { PdfDropzone } from "@/components/documents/PdfDropzone";
import { RecentDocumentsTable } from "@/components/documents/RecentDocumentsTable";
import { DEMO_MOCKS } from "@/lib/demoMocks";
import { api, mapDocumentResponseToDocument, USE_MOCKS } from "@/services";
import { useLumiStore } from "@/store/useLumiStore";
import type { LumiDocument } from "@/types";

export default function InicioPage() {
  const router = useRouter();
  const documents = useLumiStore((state) => state.documents);
  const folders = useLumiStore((state) => state.folders);
  const diagnostics = useLumiStore((state) => state.diagnostics);
  const isLoading = useLumiStore((state) => state.isLoading);
  const isDocumentsLoading = useLumiStore((state) => state.isDocumentsLoading);
  const documentsError = useLumiStore((state) => state.documentsError);
  const error = useLumiStore((state) => state.error);
  const uploadAndAnalyze = useLumiStore((state) => state.uploadAndAnalyze);
  const setPendingUpload = useLumiStore((state) => state.setPendingUpload);
  const setDemoDocument = useLumiStore((state) => state.setDemoDocument);
  const clearError = useLumiStore((state) => state.clearError);
  const loadDocuments = useLumiStore((state) => state.loadDocuments);
  const renameDocumentOnServer = useLumiStore(
    (state) => state.renameDocumentOnServer,
  );
  const removeDocument = useLumiStore((state) => state.removeDocument);

  useEffect(() => {
    if (!USE_MOCKS) void loadDocuments();
  }, [loadDocuments]);

  async function handleFileSelected(file: File) {
    const demo = DEMO_MOCKS[file.name];

    if (!demo && USE_MOCKS) {
      useLumiStore.setState({
        error:
          "En modo demostración solo están disponibles los PDF de ejemplo.",
      });
      return;
    }

    if (demo) {
      const fileUrl = URL.createObjectURL(file);
      setPendingUpload(file);
      router.push("/analizando");
      window.setTimeout(() => {
        setDemoDocument(file.name, fileUrl);
        router.push(`/diagnostico/${demo.id}`);
      }, 1500);
      return;
    }

    try {
      await uploadAndAnalyze(file);
      const sessionId = useLumiStore.getState().currentSessionId;
      if (sessionId) router.push(`/analizando?sessionId=${sessionId}`);
    } catch {
      // The store exposes the upload error to the dropzone.
    }
  }

  async function handleRename(document: LumiDocument, name: string) {
    await renameDocumentOnServer(document.id, name);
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

  async function handleDelete(document: LumiDocument) {
    removeDocument(document.id);
  }

  return (
    <main className="min-h-svh bg-[#F4F6FC] text-[#14203C]">
      <div className="mx-auto w-full max-w-7xl px-4 pb-8 pt-6 sm:px-6 sm:pt-7">
        <section aria-labelledby="welcome-title">
          <h1
            id="welcome-title"
            className="text-xl font-medium text-[#14203C] sm:text-2xl"
          >
            ¡Te damos la bienvenida a Lumi!
          </h1>
          <p className="mt-1.5 text-xs text-slate-600">
            ¿Qué material querés revisar hoy?
          </p>
          <PdfDropzone
            isLoading={isLoading}
            error={error}
            onClearError={clearError}
            onFileSelected={handleFileSelected}
          />
        </section>

        <section aria-labelledby="recent-documents-title" className="mt-4">
          <div className="mb-2 flex items-center justify-between gap-4">
            <div>
              <h2
                id="recent-documents-title"
                className="text-sm font-semibold text-[#14203C]"
              >
                Tus últimos documentos
              </h2>
              <p className="mt-0.5 text-[10px] text-slate-600">
                Retomá una revisión o consultá un análisis anterior.
              </p>
            </div>
            <Link
              href="/archivos"
              className="inline-flex shrink-0 items-center gap-1 text-[10px] font-semibold text-[#245DE9] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#245DE9]"
            >
              Ver todos
              <ArrowRight aria-hidden="true" className="size-3" />
            </Link>
          </div>
          <RecentDocumentsTable
            documents={documents}
            folders={folders}
            diagnostics={diagnostics}
            isLoading={isDocumentsLoading}
            error={documentsError}
            onRename={handleRename}
            onLoadDetails={handleLoadDetails}
            onDownload={handleDownload}
            onDelete={handleDelete}
            onRetry={() => void loadDocuments()}
          />
        </section>
      </div>
    </main>
  );
}

function isUuid(value: string): boolean {
  return /^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(value);
}
