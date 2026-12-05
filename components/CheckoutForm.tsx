"use client";

import { useActionState } from "react";
import { placeOrderAction, type OrderActionState } from "@/app/actions/orders";
import FormField from "./FormField";
import SubmitButton from "./SubmitButton";

const initialState: OrderActionState = {};

export default function CheckoutForm() {
  const [state, formAction] = useActionState(placeOrderAction, initialState);
  const errors = state.fieldErrors;

  return (
    <form
      noValidate
      action={formAction}
      className="sticker-card flex flex-col gap-5 p-5 sm:p-6"
    >
      <h2 className="font-display text-xl font-bold">Delivery details</h2>
      <FormField
        id="fullName"
        label="Full name"
        name="fullName"
        autoComplete="name"
        required
        error={errors?.fullName}
      />
      <FormField
        id="phone"
        label="Mobile number"
        name="phone"
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        placeholder="0300-1234567"
        required
        error={errors?.phone}
      />
      <FormField
        id="address"
        label="Delivery address"
        name="address"
        autoComplete="street-address"
        required
        error={errors?.address}
      />
      <FormField
        as="select"
        id="city"
        label="City"
        name="city"
        required
        error={errors?.city}
      >
        <option value="">Select a city</option>
        <option value="Lahore">Lahore</option>
        <option value="Karachi">Karachi</option>
        <option value="Islamabad">Islamabad</option>
      </FormField>
      <FormField
        as="textarea"
        id="deliveryNotes"
        label="Delivery notes (optional)"
        name="deliveryNotes"
        rows={3}
        error={errors?.deliveryNotes}
      />
      <FormField
        as="select"
        id="paymentMethod"
        label="Payment method"
        name="paymentMethod"
        error={errors?.paymentMethod}
      >
        <option value="cash-on-delivery">Cash on delivery</option>
      </FormField>
      {state.error && (
        <p role="alert" className="font-bold text-chilli">
          {state.error}
        </p>
      )}
      <SubmitButton pendingText="Placing order…" className="self-start">
        Place order
      </SubmitButton>
    </form>
  );
}
