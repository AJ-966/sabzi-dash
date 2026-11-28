"use client";

import Link from "next/link";
import { useCallback, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Button from "./Button";
import FormField from "./FormField";
import Modal from "./Modal";
import { useCart } from "./CartProvider";

type CheckoutField = "name" | "phone" | "address" | "city";
type CheckoutValues = {
  name: string;
  phone: string;
  address: string;
  city: string;
  deliveryNotes: string;
  paymentMethod: "cash-on-delivery";
};
type CheckoutErrors = Partial<Record<CheckoutField, string>>;

const initialValues: CheckoutValues = {
  name: "",
  phone: "",
  address: "",
  city: "",
  deliveryNotes: "",
  paymentMethod: "cash-on-delivery",
};

const checkoutFields: CheckoutField[] = ["name", "phone", "address", "city"];

function validateField(field: CheckoutField, value: string) {
  if (field === "name" && value.length < 3) {
    return "Enter your name using at least 3 characters.";
  }
  if (field === "phone" && !/^03\d{2}-?\d{7}$/.test(value)) {
    return "Enter a valid mobile number, e.g. 0300-1234567.";
  }
  if (field === "address" && value.length < 10) {
    return "Enter an address using at least 10 characters.";
  }
  if (field === "city" && !value) {
    return "Select your city.";
  }
  return "";
}

function createOrderNumber() {
  return `SD-${Date.now().toString(36).toUpperCase()}-${Math.floor(
    1000 + Math.random() * 9000,
  )}`;
}

interface CheckoutFormProps {
  onOrderPlaced: () => void;
}

export default function CheckoutForm({ onOrderPlaced }: CheckoutFormProps) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<CheckoutErrors>({});
  const [orderNumber, setOrderNumber] = useState<string | null>(null);
  const orderNumberRef = useRef<string | null>(null);
  const router = useRouter();
  const { clearCart } = useCart();

  function updateField(field: keyof CheckoutValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  function handleBlur(field: CheckoutField) {
    const value = values[field].trim();
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({
      ...current,
      [field]: validateField(field, value),
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (orderNumberRef.current) return;

    const trimmedValues = {
      ...values,
      name: values.name.trim(),
      phone: values.phone.trim(),
      address: values.address.trim(),
      city: values.city.trim(),
      deliveryNotes: values.deliveryNotes.trim(),
    };
    setValues(trimmedValues);

    const nextErrors = checkoutFields.reduce<CheckoutErrors>(
      (fieldErrors, field) => {
        fieldErrors[field] = validateField(field, trimmedValues[field]);
        return fieldErrors;
      },
      {},
    );
    setErrors(nextErrors);

    const firstInvalidField = checkoutFields.find(
      (field) => nextErrors[field],
    );
    if (firstInvalidField) {
      document.getElementById(firstInvalidField)?.focus();
      return;
    }

    const nextOrderNumber = createOrderNumber();
    orderNumberRef.current = nextOrderNumber;
    setOrderNumber(nextOrderNumber);
    onOrderPlaced();
    clearCart();
  }

  const closeConfirmation = useCallback(() => {
    setOrderNumber(null);
    router.push("/shop");
  }, [router]);

  return (
    <>
      <form
        noValidate
        onSubmit={handleSubmit}
        className="sticker-card flex flex-col gap-5 p-5 sm:p-6"
      >
        <h2 className="font-display text-xl font-bold">Delivery details</h2>
        <FormField
          id="name"
          label="Full name"
          autoComplete="name"
          required
          value={values.name}
          error={errors.name}
          onChange={(event) => updateField("name", event.target.value)}
          onBlur={() => handleBlur("name")}
        />
        <FormField
          id="phone"
          label="Mobile number"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="0300-1234567"
          required
          value={values.phone}
          error={errors.phone}
          onChange={(event) => updateField("phone", event.target.value)}
          onBlur={() => handleBlur("phone")}
        />
        <FormField
          id="address"
          label="Delivery address"
          autoComplete="street-address"
          required
          value={values.address}
          error={errors.address}
          onChange={(event) => updateField("address", event.target.value)}
          onBlur={() => handleBlur("address")}
        />
        <FormField
          as="select"
          id="city"
          label="City"
          required
          value={values.city}
          error={errors.city}
          onChange={(event) => updateField("city", event.target.value)}
          onBlur={() => handleBlur("city")}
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
          rows={3}
          value={values.deliveryNotes}
          onChange={(event) => updateField("deliveryNotes", event.target.value)}
        />
        <FormField
          as="select"
          id="paymentMethod"
          label="Payment method"
          value={values.paymentMethod}
          onChange={(event) =>
            updateField(
              "paymentMethod",
              event.target.value as CheckoutValues["paymentMethod"],
            )
          }
        >
          <option value="cash-on-delivery">Cash on delivery</option>
        </FormField>
        <Button type="submit" className="self-start">
          Place order
        </Button>
      </form>

      {orderNumber && (
        <Modal title="Order placed" onClose={closeConfirmation}>
          <p>
            Thank you for your order. Your order number is{" "}
            <strong className="font-mono">{orderNumber}</strong>.
          </p>
          <Link
            href="/shop"
            onClick={(event) => {
              event.preventDefault();
              closeConfirmation();
            }}
            className="inline-flex min-h-11 items-center justify-center rounded-full border-2 border-ink bg-mango px-6 py-3 font-bold shadow-sticker-sm transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-sticker-press"
          >
            Continue shopping
          </Link>
        </Modal>
      )}
    </>
  );
}
