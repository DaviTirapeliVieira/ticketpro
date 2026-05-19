export const Text = ({ children }) => <p>{children}</p>;
export const StrongText = ({ label, value }) => (
  <p>
    <strong>{label}</strong> {value}
  </p>
);
