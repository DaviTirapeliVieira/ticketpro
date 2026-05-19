import { Link } from "react-router-dom";

export const ButtonLink = ({ to, className, alt, label }) => (
  <Link to={to} className={className} alt={alt}>
    {label}
  </Link>
);
