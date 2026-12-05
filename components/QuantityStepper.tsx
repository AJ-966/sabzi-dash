"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { updateCartItemAction } from "@/app/actions/cart";

interface QuantityStepperProps {
  value: number;
  onChange?: (value: number) => void;
  productId?: string;
  min?: number;
  max?: number;
  /** Accessible name, e.g. the product being changed. */
  label?: string;
}

export default function QuantityStepper({
  value,
  onChange,
  productId,
  min = 1,
  max = 20,
  label = "Quantity",
}: QuantityStepperProps) {
  if (productId) {
    return (
      <CartQuantityStepper
        productId={productId}
        value={value}
        min={min}
        max={max}
        label={label}
      />
    );
  }

  if (!onChange) return null;

  const buttonClass =
    "flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink text-xl font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <div role="group" aria-label={label} className="inline-flex items-center gap-3">
      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={value <= min}
        onClick={() => onChange(Math.max(min, value - 1))}
        className={`${buttonClass} bg-milk`}
      >
        −
      </button>
      <span
        aria-live="polite"
        className="min-w-8 text-center font-mono text-lg font-bold"
      >
        {value}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        disabled={value >= max}
        onClick={() => onChange(Math.min(max, value + 1))}
        className={`${buttonClass} bg-pista`}
      >
        +
      </button>
    </div>
  );
}

function CartQuantityStepper({
  productId,
  value,
  min,
  max,
  label,
}: Required<Pick<QuantityStepperProps, "productId" | "value" | "min" | "max" | "label">>) {
  const [state, formAction] = useActionState(updateCartItemAction, {});
  const buttonClass =
    "flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink text-xl font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <div>
      <form action={formAction} className="inline-flex items-center gap-3">
        <input type="hidden" name="productId" value={productId} />
        <StepperSubmitButton
          quantity={Math.max(min, value - 1)}
          label="Decrease quantity"
          disabled={value <= min}
          className={`${buttonClass} bg-milk`}
        >
          −
        </StepperSubmitButton>
        <span
          role="group"
          aria-label={label}
          aria-live="polite"
          className="min-w-8 text-center font-mono text-lg font-bold"
        >
          {value}
        </span>
        <StepperSubmitButton
          quantity={Math.min(max, value + 1)}
          label="Increase quantity"
          disabled={value >= max}
          className={`${buttonClass} bg-pista`}
        >
          +
        </StepperSubmitButton>
      </form>
      <p aria-live="polite" className="min-h-5 text-xs font-bold text-berry">
        {state.error ?? state.message}
      </p>
    </div>
  );
}

function StepperSubmitButton({
  quantity,
  label,
  disabled,
  className,
  children,
}: {
  quantity: number;
  label: string;
  disabled: boolean;
  className: string;
  children: string;
}) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      name="quantity"
      value={quantity}
      aria-label={label}
      disabled={disabled || pending}
      className={className}
    >
      {pending ? "…" : children}
    </button>
  );
}
