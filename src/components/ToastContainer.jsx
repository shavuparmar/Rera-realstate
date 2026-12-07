import { FiCheckCircle, FiAlertCircle, FiInfo, FiX } from 'react-icons/fi';
import { useLandora } from '../context/useLandora';

export default function ToastContainer() {
  const { toasts, dismissToast } = useLandora();

  if (!toasts.length) return null;

  return (
    <div
      className="fixed bottom-4 right-4 z-[90] flex flex-col gap-2.5 max-w-sm w-[calc(100%-2rem)] sm:w-auto pointer-events-none"
      aria-live="polite"
    >
      {toasts.map((toast) => {
        const icon =
          toast.type === 'error' ? (
            <FiAlertCircle className="w-4 h-4 text-rose-500 shrink-0" />
          ) : toast.type === 'info' ? (
            <FiInfo className="w-4 h-4 text-[#C5A059] shrink-0" />
          ) : (
            <FiCheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
          );

        return (
          <div
            key={toast.id}
            className="pointer-events-auto flex items-center gap-3 bg-[#1F2421] text-white px-4 py-3 rounded-[10px] shadow-lg border border-white/10 text-sm animate-fade-up"
          >
            {icon}
            <span className="flex-1 leading-snug">{toast.message}</span>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="text-white/60 hover:text-white p-1"
              aria-label="Dismiss notification"
            >
              <FiX className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
