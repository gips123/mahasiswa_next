"use client";
import { useEffect, useState } from "react";
import { CheckCircle2, XCircle, AlertCircle, Info, X } from "lucide-react";
export type ToastType = "success" | "error" | "warning" | "info";
export interface ToastMessage {
  id: string;
  type: ToastType;
  title: string;
  message?: string;
}
interface ToastContextType {
  toasts: ToastMessage[];
  addToast: (toast: Omit<ToastMessage, "id">) => void;
  removeToast: (id: string) => void;
}
let toastListeners: ((toasts: ToastMessage[]) => void)[] = [];
let memoryToasts: ToastMessage[] = [];
export const toast = {
  success: (title: string, message?: string) => addToast({ type: "success", title, message }),
  error: (title: string, message?: string) => addToast({ type: "error", title, message }),
  warning: (title: string, message?: string) => addToast({ type: "warning", title, message }),
  info: (title: string, message?: string) => addToast({ type: "info", title, message }),
};
function addToast(toast: Omit<ToastMessage, "id">) {
  const id = Math.random().toString(36).substring(2, 9);
  const newToast = { ...toast, id };
  memoryToasts = [...memoryToasts, newToast];
  
  toastListeners.forEach((listener) => listener(memoryToasts));
  
  setTimeout(() => {
    removeToast(id);
  }, 5000);
}
function removeToast(id: string) {
  memoryToasts = memoryToasts.filter((t) => t.id !== id);
  toastListeners.forEach((listener) => listener(memoryToasts));
}
export function ToastContainer() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  useEffect(() => {
    const listener = (newToasts: ToastMessage[]) => {
      setToasts(newToasts);
    };
    
    toastListeners.push(listener);
    
    setToasts(memoryToasts);
    
    return () => {
      toastListeners = toastListeners.filter((l) => l !== listener);
    };
  }, []);
  if (toasts.length === 0) return null;
  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col justify-end gap-3 md:right-6 md:bottom-6">
      {toasts.map((t) => (
        <ToastItem key={t.id} toast={t} onClose={() => removeToast(t.id)} />
      ))}
    </div>
  );
}
function ToastItem({ toast, onClose }: { toast: ToastMessage; onClose: () => void }) {
  const icons = {
    success: <CheckCircle2 className="h-5 w-5 text-green-500" />,
    error: <XCircle className="h-5 w-5 text-red-500" />,
    warning: <AlertCircle className="h-5 w-5 text-yellow-500" />,
    info: <Info className="h-5 w-5 text-blue-500" />,
  };
  return (
    <div
      className={`pointer-events-auto flex w-full max-w-[300px] items-start gap-3 overflow-hidden rounded-lg border border-gray-200 bg-white p-3 shadow-lg transition-all`}
      role="alert"
    >
      <div className="shrink-0">{icons[toast.type]}</div>
      <div className="flex-1 mt-0.5">
        <h3 className="text-sm font-medium text-gray-900">{toast.title}</h3>
        {toast.message && <p className="mt-1 text-sm text-gray-500">{toast.message}</p>}
      </div>
      <button
        onClick={onClose}
        className="shrink-0 rounded-lg p-1 text-gray-400 hover:bg-black/5 hover:text-gray-900 transition-colors"
      >
        <span className="sr-only">Close</span>
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
