"use client";

import { useRef, useState, type ChangeEvent, type DragEvent } from "react";
import { AlertCircle, Upload } from "lucide-react";
import { Button } from "@/components/ui/Button";

const MAX_FILE_SIZE = 25 * 1024 * 1024;

interface PdfDropzoneProps {
  isLoading: boolean;
  error: string | null;
  onClearError: () => void;
  onFileSelected: (file: File) => void | Promise<void>;
}

export function PdfDropzone({
  isLoading,
  error,
  onClearError,
  onFileSelected,
}: PdfDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const dragDepth = useRef(0);
  const [isDragging, setIsDragging] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const visibleError = validationError ?? error;

  async function handleFile(file?: File) {
    if (!file || isLoading) return;

    setValidationError(null);
    onClearError();

    if (
      !file.name.toLowerCase().endsWith(".pdf") ||
      (file.type && file.type !== "application/pdf")
    ) {
      setValidationError("El archivo debe ser un PDF válido.");
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setValidationError("El archivo supera el límite de 25 MB.");
      return;
    }

    const signature = await file.slice(0, 5).text();
    if (signature !== "%PDF-") {
      setValidationError(
        "El archivo seleccionado no parece ser un PDF válido.",
      );
      return;
    }

    void onFileSelected(file);
  }

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    void handleFile(event.currentTarget.files?.[0]);
    event.currentTarget.value = "";
  }

  function handleDragEnter(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    dragDepth.current += 1;
    setIsDragging(true);
  }

  function handleDragOver(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    event.dataTransfer.dropEffect = "copy";
  }

  function handleDragLeave(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    dragDepth.current -= 1;
    if (dragDepth.current <= 0) {
      dragDepth.current = 0;
      setIsDragging(false);
    }
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    dragDepth.current = 0;
    setIsDragging(false);
    void handleFile(event.dataTransfer.files[0]);
  }

  return (
    <div
      onDragEnter={handleDragEnter}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      role="region"
      tabIndex={0}
      aria-label="Zona para cargar un archivo PDF"
      className={`mx-auto mt-4 flex min-h-48 max-w-3xl flex-col items-center justify-center rounded-xl border border-dashed px-5 py-5 text-center transition-colors sm:min-h-48 ${
        isDragging
          ? "border-[#6360ED] bg-[#E8EDFC]"
          : "border-[#817CFF] bg-white"
      }`}
    >
      <div className="grid size-10 place-items-center rounded-full bg-[#E8EDFC] text-[#245DE9]">
        <Upload aria-hidden="true" className="size-5" strokeWidth={2.5} />
      </div>
      <p className="mt-3 text-sm font-semibold text-[#14203C]">
        Arrastrá tu PDF aquí o
      </p>
      <p className="mt-1 text-xs text-slate-600">
        Seleccioná el archivo desde tu dispositivo.
      </p>
      <input
        ref={inputRef}
        type="file"
        accept="application/pdf,.pdf"
        onChange={handleFileChange}
        className="sr-only"
        aria-label="Seleccionar archivo PDF"
        disabled={isLoading}
      />
      <Button
        type="button"
        variant="lumi-primary"
        onClick={() => inputRef.current?.click()}
        disabled={isLoading}
        className="mt-4 min-h-8 px-3 text-xs"
      >
        {isLoading ? "Subiendo..." : "Seleccionar archivo"}
      </Button>
      <p className="mt-3 text-xs text-slate-600">PDF máximo 25MB</p>
      {visibleError && (
        <div
          id="pdf-upload-error"
          role="alert"
          aria-live="assertive"
          className="mt-3 flex items-center gap-2 text-sm font-medium text-red-700"
        >
          <AlertCircle aria-hidden="true" className="size-4 shrink-0" />
          <span>{visibleError}</span>
          <button
            type="button"
            onClick={() => {
              setValidationError(null);
              onClearError();
            }}
            className="ml-1 underline hover:text-red-900"
          >
            Descartar
          </button>
        </div>
      )}
    </div>
  );
}
