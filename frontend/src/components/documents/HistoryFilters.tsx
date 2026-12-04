"use client";

import { Search } from "lucide-react";
import type { LumiDocument } from "@/types";

export type HistoryDateRange = "all" | "7" | "30" | "90" | "year";

interface HistoryFiltersProps {
  type: string;
  types: string[];
  status: "all" | LumiDocument["status"];
  statuses: LumiDocument["status"][];
  dateRange: HistoryDateRange;
  search: string;
  onTypeChange: (value: string) => void;
  onStatusChange: (value: "all" | LumiDocument["status"]) => void;
  onDateRangeChange: (value: HistoryDateRange) => void;
  onSearchChange: (value: string) => void;
}

const controlClassName =
  "h-9 min-w-0 w-full rounded-md border border-[#D5DEEF] bg-white px-3 text-[11px] text-[#14203C] outline-none focus-visible:border-[#6360ED] focus-visible:ring-2 focus-visible:ring-[#6360ED]/20";

export function HistoryFilters({
  type,
  types,
  status,
  statuses,
  dateRange,
  search,
  onTypeChange,
  onStatusChange,
  onDateRangeChange,
  onSearchChange,
}: HistoryFiltersProps) {
  return (
    <section
      aria-label="Buscar y filtrar documentos"
      className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4"
    >
      <label>
        <span className="sr-only">Filtrar por tipo</span>
        <select
          aria-label="Tipo"
          className={controlClassName}
          value={type}
          onChange={(event) => onTypeChange(event.currentTarget.value)}
        >
          <option value="all">Todos los tipos</option>
          {types.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>

      <label>
        <span className="sr-only">Filtrar por estado</span>
        <select
          aria-label="Estado"
          className={controlClassName}
          value={status}
          onChange={(event) =>
            onStatusChange(
              event.currentTarget.value as "all" | LumiDocument["status"],
            )
          }
        >
          <option value="all">Todos los estados</option>
          {statuses.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>

      <label>
        <span className="sr-only">Filtrar por fecha</span>
        <select
          aria-label="Fecha"
          className={controlClassName}
          value={dateRange}
          onChange={(event) =>
            onDateRangeChange(event.currentTarget.value as HistoryDateRange)
          }
        >
          <option value="all">Todas las fechas</option>
          <option value="7">Últimos 7 días</option>
          <option value="30">Últimos 30 días</option>
          <option value="90">Últimos 90 días</option>
          <option value="year">Este año</option>
        </select>
      </label>

      <label className="relative block">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-[#14203C]"
        />
        <span className="sr-only">Buscar por nombre o ubicación</span>
        <input
          type="search"
          aria-label="Buscar"
          placeholder="Buscar"
          value={search}
          onChange={(event) => onSearchChange(event.currentTarget.value)}
          className={`${controlClassName} pl-8`}
        />
      </label>
    </section>
  );
}
