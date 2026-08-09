import { type DialogHTMLAttributes, type ReactNode, forwardRef, useEffect, useRef } from "react";
import { cn } from "../../lib/utils";

interface ModalProps extends DialogHTMLAttributes<HTMLDialogElement> {
  open?: boolean;
  onClose?: () => void;
  title?: string;
  children: ReactNode;
}

const Modal = forwardRef<HTMLDialogElement, ModalProps>(
  ({ open, onClose, title, children, className, ...props }, ref) => {
    const innerRef = useRef<HTMLDialogElement>(null);
    const resolvedRef = ref ?? innerRef;

    useEffect(() => {
      const el = (resolvedRef as React.RefObject<HTMLDialogElement | null>).current;
      if (!el) return;
      if (open && !el.open) {
        el.showModal();
      } else if (!open && el.open) {
        el.close();
      }
    }, [open, resolvedRef]);

    return (
      <dialog
        ref={resolvedRef}
        onClose={onClose}
        className={cn(
          "m-auto rounded-xl border bg-popover text-popover-fg shadow-lg backdrop:bg-black/50 backdrop:backdrop-blur-sm",
          "w-full max-w-lg p-0",
          className,
        )}
        {...props}
      >
        <div className="flex items-center justify-between border-b px-6 py-4">
          <h2 className="text-lg font-semibold">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-md text-fg-muted hover:bg-secondary hover:text-fg transition-colors"
            aria-label="Close"
          >
            ✕
          </button>
        </div>
        <div className="px-6 py-4">{children}</div>
      </dialog>
    );
  },
);
Modal.displayName = "Modal";

export { Modal };
export type { ModalProps };
