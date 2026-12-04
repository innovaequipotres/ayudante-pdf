"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const pageButtonClass =
    "grid size-7 place-items-center rounded border text-[11px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6360ED]";

  return (
    <nav
      aria-label="Paginación de documentos"
      className="flex items-center gap-1"
    >
      <button
        type="button"
        aria-label="Página anterior"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        className={`${pageButtonClass} mr-2 border-[#D5DEEF] bg-white text-[#14203C] disabled:cursor-not-allowed disabled:opacity-40`}
      >
        <ChevronLeft aria-hidden="true" className="size-3.5" />
      </button>
      {Array.from({ length: totalPages }, (_, index) => index + 1).map(
        (page) => {
          const isCurrentPage = page === currentPage;
          return (
            <button
              key={page}
              type="button"
              aria-label={`Página ${page}`}
              aria-current={isCurrentPage ? "page" : undefined}
              onClick={() => onPageChange(page)}
              className={`${pageButtonClass} ${
                isCurrentPage
                  ? "border-[#6360ED] bg-[#6360ED] text-white"
                  : "border-[#B8C2D6] bg-white text-[#14203C] hover:bg-[#F4F6FC]"
              }`}
            >
              {page}
            </button>
          );
        },
      )}
      <button
        type="button"
        aria-label="Página siguiente"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        className={`${pageButtonClass} ml-2 border-[#B8C2D6] bg-white text-[#14203C] disabled:cursor-not-allowed disabled:opacity-40`}
      >
        <ChevronRight aria-hidden="true" className="size-3.5" />
      </button>
    </nav>
  );
}
