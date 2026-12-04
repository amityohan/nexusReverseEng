import { useStore } from '../../context/StoreContext';

export default function ToastNotification() {
  const { toast, dismissToast } = useStore();
  if (!toast) return null;

  return (
    <div
      key={toast.id}
      className={`nexora-toast toast-${toast.type}`}
      role="status"
      aria-live="polite"
    >
      <span className="nexora-toast-dot" aria-hidden="true" />
      <span className="nexora-toast-msg">{toast.message}</span>
      <button
        type="button"
        className="nexora-toast-close"
        onClick={dismissToast}
        aria-label="Dismiss notification"
      >
        ×
      </button>
    </div>
  );
}
