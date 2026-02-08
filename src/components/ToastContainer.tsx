import { createPortal } from "react-dom";
import { X, CheckCircle, AlertCircle, Info } from "lucide-react";
import { useDepStore } from "../store/useDepStore";

const icons = {
  success: CheckCircle,
  error: AlertCircle,
  info: Info,
} as const;

const colors = {
  success: "text-emerald",
  error: "text-rose",
  info: "text-violet",
} as const;

export function ToastContainer() {
  const toasts = useDepStore((s) => s.toasts);
  const removeToast = useDepStore((s) => s.removeToast);

  if (toasts.length === 0) return null;

  return createPortal(
    <div className="fixed right-4 top-4 z-[60] flex flex-col gap-2">
      {toasts.map((toast) => {
        const Icon = icons[toast.type];
        return (
          <div
            key={toast.id}
            className="toast-enter flex items-center gap-2.5 rounded-lg border border-border bg-surface px-3.5 py-2.5 shadow-lg"
          >
            <Icon size={14} className={colors[toast.type]} />
            <span className="text-xs text-text">{toast.message}</span>
            <button
              onClick={() => removeToast(toast.id)}
              className="ml-2 flex h-5 w-5 shrink-0 items-center justify-center rounded text-text-3 transition-colors hover:text-text-2"
            >
              <X size={11} />
            </button>
          </div>
        );
      })}
    </div>,
    document.body
  );
}
