"use client";

import type { OrderStatus } from "@prisma/client";
import { useState, useActionState } from "react";
import {
  updateOrderStatusAction,
  type OrderStatusActionState,
} from "@/app/actions/admin-orders";
import { getAllowedOrderTransitions } from "@/lib/order-status";
import FormField from "@/components/FormField";
import SubmitButton from "@/components/SubmitButton";

const initialState: OrderStatusActionState = {};

export default function OrderStatusForm({
  orderId,
  currentStatus,
}: {
  orderId: string;
  currentStatus: OrderStatus;
}) {
  const availableStatuses = getAllowedOrderTransitions(currentStatus);
  const [status, setStatus] = useState<OrderStatus>(
    availableStatuses[0] ?? currentStatus,
  );
  const [state, formAction] = useActionState(updateOrderStatusAction, initialState);

  if (!availableStatuses.length) {
    return <p className="text-sm text-muted">No further status changes are available.</p>;
  }

  return (
    <form action={formAction} className="flex flex-col gap-3">
      <input type="hidden" name="orderId" value={orderId} />
      <FormField
        as="select"
        id="nextStatus"
        label="Update status"
        name="status"
        value={status}
        onChange={(event) => setStatus(event.target.value as OrderStatus)}
      >
        {availableStatuses.map((nextStatus) => (
          <option key={nextStatus} value={nextStatus}>
            {nextStatus.replaceAll("_", " ")}
          </option>
        ))}
      </FormField>
      {state.error && (
        <p role="alert" className="text-sm font-bold text-chilli">
          {state.error}
        </p>
      )}
      {state.message && (
        <p role="status" className="text-sm font-bold text-berry">
          {state.message}
        </p>
      )}
      <SubmitButton pendingText="Updating status…" className="self-start">
        Update status
      </SubmitButton>
    </form>
  );
}
