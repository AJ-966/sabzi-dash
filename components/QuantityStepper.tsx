"use client";

// Client Component: its buttons need onClick handlers that change the number.

interface QuantityStepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  /** Accessible name, e.g. the product being changed. */
  label?: string;
}

export default function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 20,
  label = "Quantity",
}: QuantityStepperProps) {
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
