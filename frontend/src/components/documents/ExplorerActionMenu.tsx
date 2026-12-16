"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { MoreVertical, type LucideIcon } from "lucide-react";

export interface ExplorerMenuItem {
  label: string;
  onSelect: () => void;
  danger?: boolean;
  disabled?: boolean;
}

interface MenuPosition {
  top: number;
  left: number;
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
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [menuPosition, setMenuPosition] = useState<MenuPosition | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    menuRef.current
      ?.querySelector<HTMLButtonElement>('[role="menuitem"]:not(:disabled)')
      ?.focus();

    function updateMenuPosition() {
      const trigger = triggerRef.current;
      const menu = menuRef.current;
      if (!trigger || !menu) return;

      const triggerRect = trigger.getBoundingClientRect();
      const menuRect = menu.getBoundingClientRect();
      const edge = 8;
      const gap = 4;
      const left = Math.max(
        edge,
        Math.min(
          triggerRect.right - menuRect.width,
          window.innerWidth - menuRect.width - edge,
        ),
      );
      const spaceBelow = window.innerHeight - triggerRect.bottom - gap - edge;
      const spaceAbove = triggerRect.top - gap - edge;
      const opensAbove =
        spaceBelow < menuRect.height && spaceAbove > spaceBelow;
      const top = opensAbove
        ? Math.max(edge, triggerRect.top - menuRect.height - gap)
        : Math.min(
            triggerRect.bottom + gap,
            window.innerHeight - menuRect.height - edge,
          );

      setMenuPosition((current) =>
        current?.top === top && current.left === left ? current : { top, left },
      );
    }

    function handlePointerDown(event: PointerEvent) {
      const target = event.target as Node;
      if (
        !rootRef.current?.contains(target) &&
        !menuRef.current?.contains(target)
      ) {
        setIsOpen(false);
        setMenuPosition(null);
      }
    }

    function handleEscape(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        setMenuPosition(null);
        triggerRef.current?.focus();
      }
    }

    updateMenuPosition();
    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleEscape);
    window.addEventListener("resize", updateMenuPosition);
    window.addEventListener("scroll", updateMenuPosition, true);
    return () => {
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleEscape);
      window.removeEventListener("resize", updateMenuPosition);
      window.removeEventListener("scroll", updateMenuPosition, true);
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
      {isOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            ref={menuRef}
            id={menuId}
            role="menu"
            aria-label={label}
            onKeyDown={handleKeyDown}
            style={{
              top: menuPosition?.top ?? 0,
              left: menuPosition?.left ?? 0,
              visibility: menuPosition ? "visible" : "hidden",
            }}
            className="fixed z-1000 max-h-[calc(100dvh-1rem)] w-44 overflow-y-auto rounded-md border border-[#D5DEEF] bg-white py-1 shadow-lg"
          >
            {items.map((item) => (
              <button
                key={item.label}
                type="button"
                role="menuitem"
                disabled={item.disabled}
                onClick={() => {
                  setIsOpen(false);
                  setMenuPosition(null);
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
          </div>,
          window.document.body,
        )}
    </div>
  );
}
