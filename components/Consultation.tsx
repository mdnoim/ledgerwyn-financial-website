"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { consultation as copy } from "@/content/site";
import { validate, type FormErrors, type FormValues } from "@/lib/validate";
import { buttonClass, Icon } from "./ui";

const blank: FormValues = { name: "", email: "", business: "", message: "" };
const order = Object.keys(blank) as (keyof FormValues)[];

function Field({
  name,
  label,
  error,
  children,
}: {
  name: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={name} className="font-medium">
        {label}
      </label>
      <div className="mt-2">{children}</div>
      {error && (
        <p id={`${name}-error`} className="mt-2 text-alert-soft">
          {error}
        </p>
      )}
    </div>
  );
}

export function Consultation() {
  const [values, setValues] = useState(blank);
  const [errors, setErrors] = useState<FormErrors>({});
  const [sentTo, setSentTo] = useState<string | null>(null);
  const form = useRef<HTMLFormElement>(null);
  const success = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (sentTo) success.current?.focus();
  }, [sentTo]);

  const submit = (e: React.SyntheticEvent) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = order.find((k) => found[k]);
    if (first) {
      form.current?.querySelector<HTMLElement>(`#${first}`)?.focus();
      return;
    }
    // Demo only: nothing is sent or stored.
    setSentTo(values.name.trim());
    setValues(blank);
  };

  const bind = (name: keyof FormValues) => ({
    id: name,
    name,
    value: values[name],
    required: true,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const next = { ...values, [name]: e.target.value };
      setValues(next);
      // Once a field has an error, clear it as soon as the value is fixed.
      if (errors[name]) setErrors({ ...errors, [name]: validate(next)[name] });
    },
    className: `w-full rounded-xl border-2 bg-white px-4 text-lg text-ink ${errors[name] ? "border-[#e8694f]" : "border-white"}`,
  });

  return (
    <section id="consultation" className="px-2 md:px-4">
      <div className="mx-auto grid max-w-[100rem] gap-2 on-dark rounded-panel bg-green p-2 text-white md:p-3 lg:grid-cols-2">
        <div className="relative min-h-72 overflow-hidden rounded-[1.25rem] max-lg:aspect-[3/2] max-lg:w-full">
          <Image
            src={copy.photo.src}
            alt={copy.photo.alt}
            fill
            sizes="(min-width: 64rem) 50vw, 100vw"
            className="object-cover"
            style={{ objectPosition: copy.photo.position }}
          />
        </div>
        <div className="px-3 py-10 md:px-10 md:py-16 xl:px-16">
          {sentTo ? (
            <div className="fade flex h-full min-h-96 flex-col justify-center">
              <span className="grid size-14 place-items-center rounded-full bg-lime text-ink">
                <Icon name="check" className="size-7" />
              </span>
              <h2 ref={success} tabIndex={-1} className="display mt-8 break-words outline-none">
                {copy.success.heading.replace("{name}", sentTo)}
              </h2>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-mist">{copy.success.body}</p>
              <button
                type="button"
                onClick={() => setSentTo(null)}
                className="mt-8 self-start py-2 font-medium underline underline-offset-4"
              >
                {copy.success.again}
              </button>
            </div>
          ) : (
            <>
              <h2 className="display">{copy.heading}</h2>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-mist">{copy.body}</p>
              <form ref={form} noValidate onSubmit={submit} className="mt-10 grid gap-6 sm:grid-cols-2">
                <Field name="name" label={copy.fields.name.label} error={errors.name}>
                  <input {...bind("name")} autoComplete="name" maxLength={80} style={{ height: "3.25rem" }} />
                </Field>
                <Field name="email" label={copy.fields.email.label} error={errors.email}>
                  <input {...bind("email")} type="email" autoComplete="email" style={{ height: "3.25rem" }} />
                </Field>
                <div className="sm:col-span-2">
                  <Field name="business" label={copy.fields.business.label} error={errors.business}>
                    <select
                      {...bind("business")}
                      className={`${bind("business").className} select`}
                      style={{ height: "3.25rem" }}
                    >
                      <option value="">{copy.fields.business.placeholder}</option>
                      {copy.fields.business.options.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  </Field>
                </div>
                <div className="sm:col-span-2">
                  <Field name="message" label={copy.fields.message.label} error={errors.message}>
                    <textarea {...bind("message")} rows={4} style={{ paddingBlock: "0.75rem" }} />
                  </Field>
                </div>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-3 sm:col-span-2">
                  <button type="submit" className={buttonClass}>
                    {copy.submit}
                  </button>
                  <p className="text-mist">{copy.demoNote}</p>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
