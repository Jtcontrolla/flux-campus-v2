"use client";

import { useId } from "react";
import { AlertCircle, ChevronDown } from "lucide-react";

// Glass form controls with an animated focus underline and accessible errors.
function Shell({ id, label, required, error, hint, children, className = "" }) {
  return (
    <div className={`group/field ${className}`}>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between gap-3 text-sm font-medium text-ink">
        <span>
          {label}
          {required ? (
            <span className="text-brand" aria-hidden="true">
              {" "}
              *
            </span>
          ) : (
            <span className="ml-1 text-xs font-normal text-subtle">(optional)</span>
          )}
        </span>
        {hint ? <span className="text-xs font-normal text-subtle">{hint}</span> : null}
      </label>
      <div className="relative">
        {children}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-5 bottom-0 h-0.5 origin-left scale-x-0 rounded-full bg-brand transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-focus-within/field:scale-x-100"
        />
      </div>
      <p
        id={`${id}-error`}
        role={error ? "alert" : undefined}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ${error ? "mt-2 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
      >
        <span className="flex items-center gap-1.5 overflow-hidden text-sm text-danger">
          {error ? <AlertCircle aria-hidden="true" size={14} className="shrink-0" /> : null}
          {error}
        </span>
      </p>
    </div>
  );
}

function controlProps(id, { error, required, name, value, onChange, onBlur }) {
  return {
    id,
    name,
    value,
    onChange,
    onBlur,
    required,
    "aria-required": required || undefined,
    "aria-invalid": error ? "true" : "false",
    "aria-describedby": error ? `${id}-error` : undefined
  };
}

export function TextField({ label, required = false, error, hint, className, type = "text", autoComplete, placeholder, inputMode, ...rest }) {
  const id = useId();
  return (
    <Shell id={id} label={label} required={required} error={error} hint={hint} className={className}>
      <input
        type={type}
        autoComplete={autoComplete}
        placeholder={placeholder}
        inputMode={inputMode}
        className="field h-[52px]"
        {...controlProps(id, { error, required, ...rest })}
      />
    </Shell>
  );
}

export function TextArea({ label, required = false, error, hint, className, rows = 4, placeholder, ...rest }) {
  const id = useId();
  return (
    <Shell id={id} label={label} required={required} error={error} hint={hint} className={className}>
      <textarea rows={rows} placeholder={placeholder} className="field min-h-[120px] resize-y" {...controlProps(id, { error, required, ...rest })} />
    </Shell>
  );
}

export function SelectField({ label, required = false, error, hint, className, options, placeholder = "Select an option", ...rest }) {
  const id = useId();
  return (
    <Shell id={id} label={label} required={required} error={error} hint={hint} className={className}>
      <select className="field h-[52px] cursor-pointer appearance-none pr-11" {...controlProps(id, { error, required, ...rest })}>
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((opt) =>
          typeof opt === "string" ? (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ) : (
            <optgroup key={opt.label} label={opt.label}>
              {opt.options.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </optgroup>
          )
        )}
      </select>
      <ChevronDown aria-hidden="true" size={18} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-subtle" />
    </Shell>
  );
}

// Hidden from people and assistive tech; bots that fill every field get caught server-side.
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Company
        <input type="text" name="company" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}
