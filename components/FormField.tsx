"use client";

import type {
  ChangeEventHandler,
  FocusEventHandler,
  HTMLInputTypeAttribute,
  ReactNode,
} from "react";
import { cn } from "@/lib/cn";

interface SharedFieldProps {
  id: string;
  label: string;
  error?: string;
  className?: string;
  name?: string;
  required?: boolean;
  disabled?: boolean;
}

type InputFieldProps = SharedFieldProps & {
  as?: "input";
  value?: string;
  onChange?: ChangeEventHandler<HTMLInputElement>;
  onBlur?: FocusEventHandler<HTMLInputElement>;
  type?: HTMLInputTypeAttribute;
  autoComplete?: string;
  inputMode?:
    | "none"
    | "text"
    | "tel"
    | "url"
    | "email"
    | "numeric"
    | "decimal"
    | "search";
  placeholder?: string;
  maxLength?: number;
  min?: number | string;
  max?: number | string;
  step?: number | string;
};

type SelectFieldProps = SharedFieldProps & {
  as: "select";
  value?: string;
  onChange?: ChangeEventHandler<HTMLSelectElement>;
  onBlur?: FocusEventHandler<HTMLSelectElement>;
  children: ReactNode;
};

type TextareaFieldProps = SharedFieldProps & {
  as: "textarea";
  value?: string;
  onChange?: ChangeEventHandler<HTMLTextAreaElement>;
  onBlur?: FocusEventHandler<HTMLTextAreaElement>;
  placeholder?: string;
  rows?: number;
};

type FormFieldProps = InputFieldProps | SelectFieldProps | TextareaFieldProps;

export default function FormField(props: FormFieldProps) {
  const controlClass = cn(
    "sticker-input",
    props.as === "textarea" && "min-h-28 py-3",
    props.error && "border-chilli",
    props.className,
  );
  const describedBy = props.error ? `${props.id}-error` : undefined;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={props.id} className="text-sm font-bold">
        {props.label}
      </label>
      {props.as === "select" ? (
        <select
          id={props.id}
          name={props.name}
          required={props.required}
          disabled={props.disabled}
          value={props.value}
          onChange={props.onChange}
          onBlur={props.onBlur}
          className={controlClass}
          aria-invalid={Boolean(props.error)}
          aria-describedby={describedBy}
        >
          {props.children}
        </select>
      ) : props.as === "textarea" ? (
        <textarea
          id={props.id}
          name={props.name}
          required={props.required}
          disabled={props.disabled}
          value={props.value}
          onChange={props.onChange}
          onBlur={props.onBlur}
          placeholder={props.placeholder}
          rows={props.rows}
          className={controlClass}
          aria-invalid={Boolean(props.error)}
          aria-describedby={describedBy}
        />
      ) : (
        <input
          id={props.id}
          name={props.name}
          required={props.required}
          disabled={props.disabled}
          value={props.value}
          onChange={props.onChange}
          onBlur={props.onBlur}
          type={props.type}
          autoComplete={props.autoComplete}
          inputMode={props.inputMode}
          placeholder={props.placeholder}
          maxLength={props.maxLength}
          min={props.min}
          max={props.max}
          step={props.step}
          className={controlClass}
          aria-invalid={Boolean(props.error)}
          aria-describedby={describedBy}
        />
      )}
      {props.error && (
        <p id={`${props.id}-error`} className="text-sm font-bold text-chilli">
          {props.error}
        </p>
      )}
    </div>
  );
}
