"use client";

import type { ShippingDetails } from "@/lib/types";

export type FormErrors = Partial<Record<keyof ShippingDetails, string>>;

interface FieldConfig {
  name: keyof ShippingDetails;
  label: string;
  type?: string;
  half?: boolean;
  placeholder?: string;
}

const FIELDS: FieldConfig[] = [
  { name: "fullName", label: "Full Name", placeholder: "Vedant Patil" },
  { name: "phone", label: "Phone Number", type: "tel", half: true, placeholder: "+91 90000 00001" },
  { name: "email", label: "Email Address", type: "email", half: true, placeholder: "you@email.com" },
  { name: "address", label: "Street Address", placeholder: "123 Crest Floor, Apt 4B" },
  { name: "city", label: "City", half: true, placeholder: "Mumbai" },
  { name: "state", label: "State", half: true, placeholder: "Maharashtra" },
  { name: "pincode", label: "Pincode / ZIP", half: true, placeholder: "400001" },
];

export function ShippingForm({
  values,
  errors,
  onChange,
}: {
  values: ShippingDetails;
  errors: FormErrors;
  onChange: (name: keyof ShippingDetails, value: string) => void;
}) {
  return (
    <div className="grid sm:grid-cols-2 gap-5">
      {FIELDS.map((field) => (
        <div key={field.name} className={field.half ? "" : "sm:col-span-2"}>
          <label htmlFor={field.name} className="font-mono text-xs uppercase tracking-widest opacity-60 block mb-2">
            {field.label}
          </label>
          <input
            id={field.name}
            name={field.name}
            type={field.type ?? "text"}
            value={values[field.name]}
            onChange={(e) => onChange(field.name, e.target.value)}
            placeholder={field.placeholder}
            aria-invalid={!!errors[field.name]}
            aria-describedby={errors[field.name] ? `${field.name}-error` : undefined}
            className={`w-full bg-charcoal border-2 rounded-sm py-3.5 px-4 text-sm outline-none transition-colors ${
              errors[field.name] ? "border-crest-red" : "border-charcoal-light focus:border-paper"
            }`}
          />
          {errors[field.name] && (
            <p id={`${field.name}-error`} className="text-crest-red text-xs font-mono mt-1.5">
              {errors[field.name]}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

export function validateShipping(values: ShippingDetails): FormErrors {
  const errors: FormErrors = {};
  if (!values.fullName.trim()) errors.fullName = "Full name is required.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Enter a valid email address.";
  if (!/^[0-9+\-\s()]{7,}$/.test(values.phone)) errors.phone = "Enter a valid phone number.";
  if (!values.address.trim()) errors.address = "Street address is required.";
  if (!values.city.trim()) errors.city = "City is required.";
  if (!values.state.trim()) errors.state = "State is required.";
  if (!/^[0-9A-Za-z\- ]{4,10}$/.test(values.pincode)) errors.pincode = "Enter a valid pincode.";
  return errors;
}
