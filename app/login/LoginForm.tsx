"use client";

import { useActionState } from "react";
import FormField from "@/components/FormField";
import SubmitButton from "@/components/SubmitButton";
import { loginAction, type LoginState } from "./actions";

interface LoginFormProps {
  callbackUrl?: string;
}

const initialState: LoginState = {};

export default function LoginForm({ callbackUrl }: LoginFormProps) {
  const [state, formAction] = useActionState(loginAction, initialState);

  return (
    <form action={formAction} noValidate className="sticker-card flex flex-col gap-5 p-5 sm:p-6">
      {callbackUrl && <input type="hidden" name="callbackUrl" value={callbackUrl} />}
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
        id="password"
        name="password"
        label="Password"
        type="password"
        autoComplete="current-password"
        required
        error={state.fieldErrors?.password}
      />
      {state.error && (
        <p role="alert" className="font-bold text-chilli">
          {state.error}
        </p>
      )}
      <SubmitButton pendingText="Logging in…">Log in</SubmitButton>
    </form>
  );
}
