"use client";

import { useActionState } from "react";
import {
  createRiderAction,
  resetRiderPasswordAction,
  type RiderActionState,
} from "@/app/actions/admin-riders";
import FormField from "@/components/FormField";
import SubmitButton from "@/components/SubmitButton";

const emptyState: RiderActionState = {};

export function CreateRiderForm() {
  const [state, formAction] = useActionState(createRiderAction, emptyState);

  return (
    <form
      action={formAction}
      className="sticker-card flex flex-col gap-5 p-5 sm:p-6"
    >
      <FormField
        id="name"
        label="Name"
        name="name"
        autoComplete="name"
        required
        error={state.fieldErrors?.name}
      />
      <FormField
        id="email"
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        required
        error={state.fieldErrors?.email}
      />
      <FormField
        id="password"
        label="Password"
        name="password"
        type="password"
        autoComplete="new-password"
        required
        error={state.fieldErrors?.password}
      />
      <FormField
        id="confirmPassword"
        label="Confirm password"
        name="confirmPassword"
        type="password"
        autoComplete="new-password"
        required
        error={state.fieldErrors?.confirmPassword}
      />
      {state.error && (
        <p role="alert" className="font-bold text-chilli">{state.error}</p>
      )}
      <SubmitButton pendingText="Creating rider…">Create rider</SubmitButton>
    </form>
  );
}

export function ResetRiderPasswordForm({ riderId }: { riderId: string }) {
  const [state, formAction] = useActionState(resetRiderPasswordAction, emptyState);

  return (
    <form action={formAction} className="flex min-w-56 flex-col gap-2">
      <input type="hidden" name="riderId" value={riderId} />
      <FormField
        id={`password-${riderId}`}
        label="New password"
        name="password"
        type="password"
        autoComplete="new-password"
        required
        error={state.fieldErrors?.password}
      />
      <FormField
        id={`confirmPassword-${riderId}`}
        label="Confirm password"
        name="confirmPassword"
        type="password"
        autoComplete="new-password"
        required
        error={state.fieldErrors?.confirmPassword}
      />
      {state.error && (
        <p role="alert" className="text-sm font-bold text-chilli">{state.error}</p>
      )}
      {state.message && (
        <p role="status" className="text-sm font-bold text-berry">{state.message}</p>
      )}
      <SubmitButton
        pendingText="Resetting…"
        variant="light"
        size="sm"
        className="self-start"
      >
        Reset password
      </SubmitButton>
    </form>
  );
}
