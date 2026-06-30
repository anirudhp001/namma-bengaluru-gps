import { useState, useEffect } from 'react';

export interface ToastMessage {
  id: string;
  title?: string;
  description: string;
  variant?: 'default' | 'destructive';
}

let toastListeners: Array<(msg: ToastMessage) => void> = [];

export function toast(msg: Omit<ToastMessage, 'id'>) {
  const id = Math.random().toString(36).substring(2);
  const fullMsg = { ...msg, id };
  toastListeners.forEach(listener => listener(fullMsg));
}

export function Toaster() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    const handleToast = (newToast: ToastMessage) => {
      setToasts(prev => [...prev, newToast]);
      setTimeout(() => {
        setToasts(prev => prev.filter(t => t.id !== newToast.id));
      }, 4000);
    };

    toastListeners.push(handleToast);
    return () => {
      toastListeners = toastListeners.filter(l => l !== handleToast);
    };
  }, []);

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map(t => (
        <div
          key={t.id}
          className={`p-4 rounded-lg shadow-lg border backdrop-blur-md transition-all duration-300 transform translate-y-0 pointer-events-auto flex flex-col gap-1 ${
            t.variant === 'destructive'
              ? 'bg-red-950/80 border-red-500 text-red-100'
              : 'bg-black/80 border-emerald-500/30 text-emerald-100'
          }`}
        >
          {t.title && <span className="font-bold text-sm">{t.title}</span>}
          <span className="text-xs opacity-90">{t.description}</span>
        </div>
      ))}
    </div>
  );
}
