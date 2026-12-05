"use client";

import { useFormStatus } from "react-dom";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import Button from "@/components/Button";

interface SubmitButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type" | "children"> {
  children: ReactNode;
  pendingText: string;
  variant?: "primary" | "secondary" | "ink" | "light";
  size?: "md" | "sm";
}

export default function SubmitButton({
  children,
  pendingText,
  className,
  variant,
  size,
  ...rest
}: SubmitButtonProps) {
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      disabled={pending}
      className={className}
      variant={variant}
      size={size}
      {...rest}
    >
      {pending ? pendingText : children}
    </Button>
  );
}
