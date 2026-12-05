"use client";

import { useActionState } from "react";
import { cancelOrderAction } from "@/app/actions/orders";
import SubmitButton from "./SubmitButton";

export default function CancelOrderButton({ orderId }: { orderId: string }) {
  const [state, formAction] = useActionState(cancelOrderAction, {});

  return (
    <div className="flex flex-col items-start gap-2">
      <form action={formAction}>
        <input type="hidden" name="orderId" value={orderId} />
        <SubmitButton pendingText="Cancelling…" variant="light">
          Cancel order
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
