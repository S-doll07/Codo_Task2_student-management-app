
import { useEffect } from "react";
import { CheckCircle, XCircle, Info, AlertTriangle, X } from "lucide-react";
import "./Notification.css";

const icons = {
  success: CheckCircle,
  error: XCircle,
  info: Info,
  warning: AlertTriangle,
};

function Notification({ notification, onClose }) {
  useEffect(() => {
    if (!notification) return;

    const timer = setTimeout(onClose, 3500);
    return () => clearTimeout(timer);
  }, [notification, onClose]);

  if (!notification) return null;

  const Icon = icons[notification.type] || Info;

  return (
    <div className={`notification-toast ${notification.type || "info"}`}>
      <Icon size={23} />

      <div className="notification-message">
        <strong>{notification.title}</strong>
        <span>{notification.message}</span>
      </div>

      <button type="button" onClick={onClose} aria-label="Dismiss notification">
        <X size={18} />
      </button>
    </div>
  );
}

export default Notification;
