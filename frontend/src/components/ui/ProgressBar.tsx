import clsx from "clsx";
import { twMerge } from "tailwind-merge";

export interface ProgressBarProps {
  value: number;
  showPercentage?: boolean;
  label?: string;
  className?: string;
}

export function ProgressBar({
  value,
  showPercentage = true,
  label = "Progreso",
  className,
}: ProgressBarProps) {
  const safeValue = Number.isFinite(value) ? value : 0;
  const clampedValue = Math.min(100, Math.max(0, safeValue));
  const roundedValue = Math.round(clampedValue);

  return (
    <div className={twMerge(clsx("flex w-full items-center gap-4", className))}>
      <div
        role="progressbar"
        aria-valuenow={roundedValue}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label}
        className="h-2 flex-1 overflow-hidden rounded-full bg-[#14203C]"
      >
        <div
          className="h-full rounded-full bg-[#6360ED] transition-[width] duration-300 motion-reduce:transition-none"
          style={{ width: `${clampedValue}%` }}
        />
      </div>

      {showPercentage && (
        <span className="w-12 text-right text-sm font-semibold tabular-nums text-[#14203C]">
          {roundedValue} %
        </span>
      )}
    </div>
  );
}
