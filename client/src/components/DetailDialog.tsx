import { createPortal } from "react-dom";
import { isolateOverlay, moveDialogFocus } from "@/lib/dialogFocus";
import { X } from "lucide-react";
import { useLayoutEffect, useRef, type ReactNode } from "react";

type DetailProps = { titleId: string; caption: string; onClose: () => void; children: ReactNode };

export function DetailDialog({ titleId, caption, onClose, children }: DetailProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  useLayoutEffect(() => {
    const node = dialog.current!;
    const opener = document.activeElement;
    const native = typeof node.showModal === "function" && typeof node.close === "function";
    if (native) node.showModal();
    else {
      node.setAttribute("role", "dialog");
      node.setAttribute("open", "");
    }
    const release = isolateOverlay(node, close.current);
    return () => {
      release();
      if (native) node.close();
      else node.removeAttribute("open");
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus({ preventScroll: true });
    };
  }, []);

  return createPortal(
    <dialog
      ref={dialog}
      className="sj-modal-backdrop"
      aria-labelledby={titleId}
      aria-modal="true"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          onClose();
          return;
        }
        if (event.key !== "Tab" || event.ctrlKey || event.altKey || event.metaKey) return;
        event.preventDefault();
        moveDialogFocus(event.currentTarget, event.shiftKey);
      }}
    >
      <div className="sj-modal">
        <div className="sj-modal__top">
          <span>{caption}</span>
          <button type="button" ref={close} onClick={onClose} aria-label="상세 창 닫기">
            <X size={20} />
          </button>
        </div>
        {children}
      </div>
    </dialog>,
    document.body,
  );
}
