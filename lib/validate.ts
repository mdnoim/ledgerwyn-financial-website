import { consultation } from "@/content/site";

export type FormValues = { name: string; email: string; business: string; message: string };
export type FormErrors = Partial<Record<keyof FormValues, string>>;

const EMAIL = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;

export function validate(values: FormValues): FormErrors {
  const f = consultation.fields;
  const errors: FormErrors = {};
  const email = values.email.trim();
  if (!values.name.trim()) errors.name = f.name.error;
  if (!email) errors.email = f.email.error;
  else if (!EMAIL.test(email)) errors.email = f.email.invalid;
  if (!values.business) errors.business = f.business.error;
  if (values.message.trim().length < f.message.min) errors.message = f.message.error;
  return errors;
}
