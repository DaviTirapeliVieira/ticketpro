import "./avatar.component.scss";

export const Avatar = ({ src, alt }) => {
  return <img className="photo" src={src} alt={alt} />;
};
