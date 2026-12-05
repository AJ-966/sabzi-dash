"use client";

import { useActionState } from "react";
import {
  advanceOrderAction,
  cancelDeliveryAction,
  claimOrderAction,
} from "@/app/actions/rider";
import SubmitButton from "@/components/SubmitButton";

export function ClaimOrderButton({ orderId }: { orderId: string }) {
  const [state, formAction] = useActionState(claimOrderAction, {});

  return (
    <div className="flex flex-col items-start gap-2">
      <form action={formAction}>
        <input type="hidden" name="orderId" value={orderId} />
        <SubmitButton pendingText="Taking order…">Take order</SubmitButton>
      </form>
      {state.error && (
        <p role="alert" className="text-sm font-bold text-chilli">
          {state.error}
        </p>
      )}
    </div>
  );
}

export function AdvanceOrderButton({
  orderId,
  nextStatus,
  label,
}: {
  orderId: string;
  nextStatus: "OUT_FOR_DELIVERY" | "DELIVERED";
  label: string;
}) {
  const [state, formAction] = useActionState(advanceOrderAction, {});

  return (
    <div className="flex flex-col items-start gap-2">
      <form action={formAction}>
        <input type="hidden" name="orderId" value={orderId} />
        <input type="hidden" name="nextStatus" value={nextStatus} />
        <SubmitButton pendingText="Updating order…">{label}</SubmitButton>
      </form>
      {state.error && (
        <p role="alert" className="text-sm font-bold text-chilli">
          {state.error}
        </p>
      )}
    </div>
  );
}

export function CancelDeliveryButton({ orderId }: { orderId: string }) {
  const [state, formAction] = useActionState(cancelDeliveryAction, {});

  return (
    <div className="flex flex-col items-start gap-2">
      <form
        action={formAction}
        onSubmit={(event) => {
          if (!window.confirm("Are you sure you can't deliver this order?")) {
            event.preventDefault();
          }
        }}
      >
        <input type="hidden" name="orderId" value={orderId} />
        <SubmitButton
          pendingText="Cancelling…"
          variant="light"
          size="sm"
        >
          Can&apos;t deliver
        </SubmitButton>
      </form>
      {state.error && (
        <p role="alert" className="text-sm font-bold text-chilli">
          {state.error}
        </p>
      )}
    </div>
  );
}
