"use client";

import { useFormStatus } from "react-dom";
import type { ReactNode } from "react";
import Button from "@/components/Button";

interface SubmitButtonProps {
  children: ReactNode;
  pendingText: string;
  className?: string;
}

export default function SubmitButton({
  children,
  pendingText,
  className,
}: SubmitButtonProps) {
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      disabled={pending}
      className={className}
    >
      {pending ? pendingText : children}
    </Button>
  );
}
