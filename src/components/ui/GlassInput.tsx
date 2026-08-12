"use client";

import {
  useId,
  useRef,
  type ComponentPropsWithoutRef,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import "./GlassInput.css";

export type GlassInputProps = Omit<
  ComponentPropsWithoutRef<"input">,
  "className" | "onSubmit"
> & {
  className?: string;
  wrapperClassName?: string;
  onSend?: (value: string) => void;
  submitLabel?: string;
  showSubmit?: boolean;
};

function ArrowIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5 12h14M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function GlassInput({
  className = "",
  wrapperClassName = "",
  onSend,
  submitLabel = "Enviar",
  showSubmit = true,
  disabled,
  id,
  placeholder = "tu@empresa.com",
  type = "email",
  onKeyDown,
  ...inputProps
}: GlassInputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = () => {
    if (disabled || !onSend || !inputRef.current) return;
    onSend(inputRef.current.value.trim());
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented || event.key !== "Enter") return;
    event.preventDefault();
    handleSubmit();
  };

  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    handleSubmit();
  };

  return (
    <form
      className={`glass-input ${wrapperClassName}`.trim()}
      onSubmit={handleFormSubmit}
      noValidate
    >
      <span className="glass-input__shine" aria-hidden="true" />

      <input
        {...inputProps}
        ref={inputRef}
        id={inputId}
        type={type}
        className={`glass-input__field ${className}`.trim()}
        placeholder={placeholder}
        disabled={disabled}
        onKeyDown={handleKeyDown}
      />

      {showSubmit && (
        <button
          type="submit"
          className="glass-input__submit"
          aria-label={submitLabel}
          disabled={disabled}
        >
          <ArrowIcon />
        </button>
      )}
    </form>
  );
}
