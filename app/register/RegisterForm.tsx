"use client";

import { useActionState } from "react";
import FormField from "@/components/FormField";
import SubmitButton from "@/components/SubmitButton";
import { registerAction, type RegisterState } from "./actions";

interface RegisterFormProps {
  callbackUrl?: string;
}

const initialState: RegisterState = {};

export default function RegisterForm({ callbackUrl }: RegisterFormProps) {
  const [state, formAction] = useActionState(registerAction, initialState);

  return (
    <form action={formAction} noValidate className="sticker-card flex flex-col gap-5 p-5 sm:p-6">
      {callbackUrl && <input type="hidden" name="callbackUrl" value={callbackUrl} />}
      <FormField
        id="name"
        name="name"
        label="Name"
        autoComplete="name"
        required
        error={state.fieldErrors?.name}
      />
      <FormField
        id="email"
        name="email"
        label="Email"
        type="email"
        autoComplete="email"
        required
        error={state.fieldErrors?.email}
      />
      <FormField
        id="phone"
        name="phone"
        label="Mobile number (optional)"
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        placeholder="0300-1234567"
        error={state.fieldErrors?.phone}
      />
      <FormField
        id="password"
        name="password"
        label="Password"
        type="password"
        autoComplete="new-password"
        required
        error={state.fieldErrors?.password}
      />
      <FormField
        id="confirmPassword"
        name="confirmPassword"
        label="Confirm password"
        type="password"
        autoComplete="new-password"
        required
        error={state.fieldErrors?.confirmPassword}
      />
      {state.error && (
        <p role="alert" className="font-bold text-chilli">
          {state.error}
        </p>
      )}
      <SubmitButton pendingText="Creating account…">Create account</SubmitButton>
    </form>
  );
}
