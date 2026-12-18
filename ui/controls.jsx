import { useId } from 'react';

export function Button({ tone = 'primary', size = 'normal', type = 'button', className = '', ...props }) {
  return <button type={type} className={`list-button ${tone} ${size} ${className}`} {...props} />;
}

export function TextField({ label, error, id, ...props }) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const errorId = `${fieldId}-error`;

  return (
    <div className="list-field">
      <label htmlFor={fieldId}>{label}</label>
      <input
        {...props}
        id={fieldId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
      />
      {error && <small id={errorId}>{error}</small>}
    </div>
  );
}
