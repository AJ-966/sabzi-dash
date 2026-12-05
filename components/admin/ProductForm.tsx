"use client";

import { useActionState, useState } from "react";
import type { ProductActionState, ProductFormAction } from "@/app/actions/products";
import { categoryMap, categoryValues } from "@/lib/categories";
import { unitLabel, unitValues } from "@/lib/labels";
import Button from "@/components/Button";
import FormField from "@/components/FormField";
import SubmitButton from "@/components/SubmitButton";

interface ProductValues {
  name: string;
  category: string;
  price: string;
  unit: string;
  image: string;
  rating: string;
  inStock: boolean;
  organic: boolean;
  description: string;
}

interface ProductFormProps {
  action: ProductFormAction;
  submitLabel: string;
  initialValues?: ProductValues;
}

const defaultValues: ProductValues = {
  name: "",
  category: "FRUITS",
  price: "",
  unit: "KG",
  image: "",
  rating: "0",
  inStock: true,
  organic: false,
  description: "",
};

const emptyState: ProductActionState = {};
type StringProductField = Exclude<keyof ProductValues, "inStock" | "organic">;

export default function ProductForm({
  action,
  submitLabel,
  initialValues,
}: ProductFormProps) {
  const [values, setValues] = useState(initialValues ?? defaultValues);
  const [state, formAction] = useActionState(action, emptyState);
  const errors = state.fieldErrors;

  function setString(field: StringProductField, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  function setBoolean(field: "inStock" | "organic", value: boolean) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  return (
    <form
      action={formAction}
      className="sticker-card flex flex-col gap-5 p-5 sm:p-6"
    >
      <FormField
        id="name"
        label="Product name"
        name="name"
        required
        value={values.name}
        error={errors?.name}
        onChange={(event) => setString("name", event.target.value)}
      />
      <FormField
        as="select"
        id="category"
        label="Category"
        name="category"
        required
        value={values.category}
        error={errors?.category}
        onChange={(event) => setString("category", event.target.value)}
      >
        {categoryValues.map((category) => (
          <option key={category} value={category}>
            {categoryMap[category].name}
          </option>
        ))}
      </FormField>
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField
          id="price"
          label="Price (Rs.)"
          name="price"
          type="number"
          min={0}
          step={1}
          required
          value={values.price}
          error={errors?.price}
          onChange={(event) => setString("price", event.target.value)}
        />
        <FormField
          as="select"
          id="unit"
          label="Unit"
          name="unit"
          required
          value={values.unit}
          error={errors?.unit}
          onChange={(event) => setString("unit", event.target.value)}
        >
          {unitValues.map((unit) => (
            <option key={unit} value={unit}>
              {unitLabel(unit)}
            </option>
          ))}
        </FormField>
      </div>
      <FormField
        id="image"
        label="Image path"
        name="image"
        placeholder="/products/item.svg"
        required
        value={values.image}
        error={errors?.image}
        onChange={(event) => setString("image", event.target.value)}
      />
      <FormField
        id="rating"
        label="Rating (0-5)"
        name="rating"
        type="number"
        min={0}
        max={5}
        step="0.1"
        required
        value={values.rating}
        error={errors?.rating}
        onChange={(event) => setString("rating", event.target.value)}
      />
      <div className="flex flex-wrap gap-x-6 gap-y-3">
        <label className="flex min-h-11 items-center gap-2 font-bold">
          <input
            type="checkbox"
            name="inStock"
            checked={values.inStock}
            onChange={(event) => setBoolean("inStock", event.target.checked)}
            className="h-5 w-5 accent-beet"
          />
          In stock
        </label>
        <label className="flex min-h-11 items-center gap-2 font-bold">
          <input
            type="checkbox"
            name="organic"
            checked={values.organic}
            onChange={(event) => setBoolean("organic", event.target.checked)}
            className="h-5 w-5 accent-beet"
          />
          Organic
        </label>
      </div>
      <FormField
        as="textarea"
        id="description"
        label="Description"
        name="description"
        rows={4}
        required
        value={values.description}
        error={errors?.description}
        onChange={(event) => setString("description", event.target.value)}
      />
      {state.error && (
        <p role="alert" className="font-bold text-chilli">
          {state.error}
        </p>
      )}
      <div className="flex flex-wrap gap-3">
        <SubmitButton pendingText="Saving…">{submitLabel}</SubmitButton>
        <Button href="/admin/products" variant="light">
          Cancel
        </Button>
      </div>
    </form>
  );
}
