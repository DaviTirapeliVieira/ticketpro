export const ErrorMessage = ({ message }) => {
  if (!message) return null;
  return (
    <div className="cont-error show">
      <i className="bi bi-exclamation-triangle-fill img-error"></i>
      <span className="span-error">{message}</span>
    </div>
  );
};
