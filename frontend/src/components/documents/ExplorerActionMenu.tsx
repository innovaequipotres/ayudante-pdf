"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { MoreVertical, type LucideIcon } from "lucide-react";

export interface ExplorerMenuItem {
  label: string;
  onSelect: () => void;
  danger?: boolean;
  disabled?: boolean;
}

interface ExplorerActionMenuProps {
  label: string;
  items: ExplorerMenuItem[];
  icon?: LucideIcon;
}

export function ExplorerActionMenu({
  label,
  items,
  icon: Icon = MoreVertical,
}: ExplorerActionMenuProps) {
  const menuId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    rootRef.current
      ?.querySelector<HTMLButtonElement>('[role="menuitem"]:not(:disabled)')
      ?.focus();

    function handlePointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setIsOpen(false);
    }

    function handleEscape(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    }

    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleEscape);
    return () => {
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const enabledItems = Array.from(
      event.currentTarget.querySelectorAll<HTMLButtonElement>(
        '[role="menuitem"]:not(:disabled)',
      ),
    );
    const currentIndex = enabledItems.indexOf(
      window.document.activeElement as HTMLButtonElement,
    );
    let nextIndex = currentIndex;

    if (event.key === "ArrowDown")
      nextIndex = (currentIndex + 1) % enabledItems.length;
    else if (event.key === "ArrowUp") {
      nextIndex =
        (currentIndex - 1 + enabledItems.length) % enabledItems.length;
    } else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = enabledItems.length - 1;
    else return;

    event.preventDefault();
    enabledItems[nextIndex]?.focus();
  }

  return (
    <div ref={rootRef} className="relative inline-flex shrink-0">
      <button
        ref={triggerRef}
        type="button"
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={() => setIsOpen((open) => !open)}
        className="inline-flex size-8 items-center justify-center rounded-md text-[#14203C] hover:bg-[#E8EDFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6360ED]"
      >
        <Icon aria-hidden="true" className="size-4" />
      </button>
      {isOpen && (
        <div
          id={menuId}
          role="menu"
          aria-label={label}
          onKeyDown={handleKeyDown}
          className="absolute right-0 top-full z-40 mt-1 w-44 rounded-md border border-[#D5DEEF] bg-white py-1 shadow-lg"
        >
          {items.map((item) => (
            <button
              key={item.label}
              type="button"
              role="menuitem"
              disabled={item.disabled}
              onClick={() => {
                setIsOpen(false);
                item.onSelect();
              }}
              className={`w-full px-3 py-2 text-left text-xs outline-none focus:bg-[#F4F6FC] disabled:cursor-not-allowed disabled:text-slate-300 ${
                item.danger
                  ? "text-red-600 focus:text-red-700"
                  : "text-[#14203C]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
