import { useId, type InputHTMLAttributes } from 'react';

type TextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> & {
  label: string;
  hint?: string;
  error?: string | undefined;
};

export const TextField = ({ label, hint, error, ...rest }: TextFieldProps) => {
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const describedBy = [hint && hintId, error && errorId].filter(Boolean).join(' ');

  return (
    <div className="al-field">
      <label className="al-field__label" htmlFor={id}>
        {label}
      </label>
      <input
        {...rest}
        id={id}
        className="al-field__input"
        {...(error ? { 'aria-invalid': true } : {})}
        {...(describedBy ? { 'aria-describedby': describedBy } : {})}
      />
      {hint ? (
        <span id={hintId} className="al-field__hint">
          {hint}
        </span>
      ) : null}
      <span id={errorId} className="al-field__error" aria-live="assertive">
        {error ? (
          <>
            <span aria-hidden="true">✕</span>
            {error}
          </>
        ) : null}
      </span>
    </div>
  );
};
