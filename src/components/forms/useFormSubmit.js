"use client";

import { useCallback, useRef, useState } from "react";
import { FORM_SCHEMAS, validateForm } from "@/lib/forms";

// Owns the values, field errors and request lifecycle of one form.
// status: "idle" | "loading" | "success" | "error"
export function useFormSubmit(type, { initialValues = {}, extraValidate } = {}) {
  const schema = FORM_SCHEMAS[type];
  const initial = Object.fromEntries(Object.keys(schema).map((k) => [k, initialValues[k] || ""]));
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");
  const formRef = useRef(null);

  const runValidation = useCallback(
    (vals) => {
      const { errors: errs } = validateForm(type, vals);
      if (extraValidate) Object.assign(errs, extraValidate(vals, errs));
      return errs;
    },
    [type, extraValidate]
  );

  const setField = (name, value) => {
    const next = { ...values, [name]: value };
    setValues(next);
    if (touched[name]) {
      const errs = runValidation(next);
      setErrors((prev) => ({ ...prev, [name]: errs[name] }));
    }
  };

  const blurField = (name) => {
    setTouched((t) => ({ ...t, [name]: true }));
    const errs = runValidation(values);
    setErrors((prev) => ({ ...prev, [name]: errs[name] }));
  };

  const bind = (name) => ({
    name,
    value: values[name],
    error: errors[name],
    onChange: (e) => setField(name, e.target.value),
    onBlur: () => blurField(name)
  });

  const reset = () => {
    setValues(initial);
    setErrors({});
    setTouched({});
    setStatus("idle");
    setMessage("");
  };

  const submit = async (e) => {
    e.preventDefault();
    if (status === "loading") return;

    const errs = runValidation(values);
    const invalid = Object.keys(errs).filter((k) => errs[k]);
    setErrors(errs);
    setTouched(Object.fromEntries(Object.keys(schema).map((k) => [k, true])));
    if (invalid.length) {
      setStatus("idle");
      setMessage("");
      formRef.current?.querySelector(`[name="${invalid[0]}"]`)?.focus();
      return;
    }

    setStatus("loading");
    setMessage("");
    const honeypot = formRef.current?.querySelector('[name="company"]')?.value || "";

    try {
      const res = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, ...values, company: honeypot })
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        setStatus("success");
        return;
      }
      if (data.fields) setErrors(data.fields);
      setStatus("error");
      setMessage(data.error || "Something went wrong. Please try again.");
    } catch {
      setStatus("error");
      setMessage("Network error. Check your connection and try again.");
    }
  };

  return { values, errors, status, message, bind, submit, reset, formRef };
}
