"use client";

import { useState } from "react";

export interface DemoField {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "select" | "textarea";
  options?: string[];
  required?: boolean;
}

const input = "mt-1.5 w-full border border-[#6b7280] bg-white px-3 py-2.5 text-base text-[#111827]";

// Browser autofill hints, keyed by field name.
const autoComplete: Record<string, string> = { name: "name", email: "email", phone: "tel" };

/** Form for the fictional demo businesses: the browser validates, nothing is sent or stored. */
export function DemoForm({ fields, submit, buttonClass }: { fields: DemoField[]; submit: string; buttonClass: string }) {
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <div ref={(el) => el?.focus()} tabIndex={-1} role="status" className="border border-[#cbd2dc] bg-white p-6 text-[#111827]">
        <p className="text-lg font-semibold">Demo form: nothing was sent.</p>
        <p className="mt-2">This is a fictional business, so your details were not sent or saved.</p>
        <button type="button" onClick={() => setDone(false)} className="mt-3 min-h-11 cursor-pointer underline">
          Back to the form
        </button>
      </div>
    );
  }

  return (
    // method="post" keeps typed details out of the URL if the form is submitted before the script loads.
    <form
      method="post"
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
      className="grid gap-4 text-sm font-medium text-[#111827] sm:grid-cols-2"
    >
      {fields.map(({ name, label, type = "text", options, required }) => (
        <label key={name} className={type === "textarea" ? "sm:col-span-2" : undefined}>
          {label}
          {!required && <span className="font-normal text-[#4b5563]"> (optional)</span>}
          {type === "textarea" ? (
            <textarea name={name} rows={5} required={required} className={input} />
          ) : type === "select" ? (
            <select name={name} required={required} className={input} defaultValue="">
              <option value="" disabled>
                Choose one
              </option>
              {options?.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          ) : (
            <input name={name} type={type} autoComplete={autoComplete[name]} required={required} className={input} />
          )}
        </label>
      ))}
      <div className="sm:col-span-2">
        <button type="submit" className={`${buttonClass} cursor-pointer`}>
          {submit}
        </button>
        <p className="mt-3 font-normal text-[#4b5563]">Demonstration only: please do not enter real personal details.</p>
      </div>
    </form>
  );
}
