export const Input = ({
  type,
  className,
  value,
  maxLength,
  onChange,
  onFocus,
  onBlur,
  placeholder,
  id,
  nameInput,
}) => (
  <div className="form-floating">
    <input
      type={type}
      className={className}
      id={id}
      name={nameInput}
      placeholder={placeholder}
      value={value}
      maxLength={maxLength}
      onChange={onChange}
      onFocus={onFocus}
      onBlur={onBlur}
    />
    <label htmlFor={id} className="text-dark">
      {placeholder}
    </label>
  </div>
);
