"use client";

import { useActionState } from "react";
import {
  deleteProductAction,
  type ProductActionState,
} from "@/app/actions/products";
import SubmitButton from "@/components/SubmitButton";

const emptyState: ProductActionState = {};

export default function DeleteProductForm({ productId }: { productId: string }) {
  const [state, formAction] = useActionState(deleteProductAction, emptyState);

  return (
    <div className="flex flex-col items-start gap-1">
      <form action={formAction}>
        <input type="hidden" name="productId" value={productId} />
        <SubmitButton
          pendingText="Deleting…"
          variant="light"
          className="min-h-10 px-3 py-1 text-sm text-chilli"
        >
          Delete
        </SubmitButton>
      </form>
      {state.error && (
        <p role="alert" className="max-w-56 text-xs font-bold text-chilli">
          {state.error}
        </p>
      )}
    </div>
  );
}
