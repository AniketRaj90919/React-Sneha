function Input({
  label,
  type,
  name,
  placeholder,
  value,
  onChange,
  error,
  required = false,
}) {
  return (
    <div className="input-group">
      {label && <label htmlFor={name}>{label}</label>}

      <input
        id={name}
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        className={error ? "input-error" : ""}
      />

      {error && <p className="error-message">{error}</p>}
    </div>
  );
}

export default Input;