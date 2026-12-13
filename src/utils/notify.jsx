import toast from "react-hot-toast";
import usePauseOnInteraction from "../hooks/usePauseOnInteraction";

const ToastCard = ({ id, type, title, message, duration }) => {
  const icons = {
    success: "bi-check-circle-fill",
    error: "bi-x-circle-fill",
    warning: "bi-exclamation-triangle-fill",
    info: "bi-info-circle-fill",
  };

  const { paused, interactionProps } = usePauseOnInteraction(duration, () =>
    toast.dismiss(id),
  );

  const handleClose = () => {
    toast.dismiss(id);
  };

  return (
    <div
      className={`app-toast toast-${type}`}
      {...interactionProps}
      style={{
        "--toast-duration": `${duration}ms`,
      }}
    >
      <div
        className="toast-background-fill"
        style={{
          animationPlayState: paused ? "paused" : "running",
        }}
      />

      <div className="toast-icon">
        <i className={`bi ${icons[type]}`} />
      </div>

      <div className="toast-content">
        <h6>{title}</h6>
        <p>{message}</p>
      </div>

      <button
        type="button"
        className="toast-close"
        onClick={handleClose}
        aria-label="Close notification"
        title="Close notification"
      >
        <i className="bi bi-x-lg" />
      </button>
    </div>
  );
};

const showToast = (type, title, message, duration = 4000) => {
  const id = toast.custom(
    () => (
      <ToastCard
        id={id}
        type={type}
        title={title}
        message={message}
        duration={duration}
      />
    ),
    {
      duration: Infinity,
      position: "bottom-right",
    },
  );

  return id;
};

export const notify = {
  success: (message, title = "Success", duration = 4000) =>
    showToast("success", title, message, duration),

  error: (message, title = "Something went wrong", duration = 4000) =>
    showToast("error", title, message, duration),


  warning: (message, title = "Warning", duration = 4000) =>
    showToast("warning", title, message, duration),

  info: (message, title = "Information", duration = 4000) =>
    showToast("info", title, message, duration),
};
