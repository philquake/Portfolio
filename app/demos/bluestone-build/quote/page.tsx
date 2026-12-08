import type { Metadata } from "next";
import { DemoForm } from "@/components/demos/DemoForm";
import { company, parishes, services } from "@/data/demos/construction";
import { button, display, PageHead, wrap } from "../ui";

export const metadata: Metadata = { title: "Get a Quote" };

export default function Quote() {
  return (
    <>
      <PageHead title="Get a quote" intro="Tell us about the job and where it is." />
      <section className={`${wrap} grid gap-12 py-16 lg:grid-cols-[1fr_20rem]`}>
        <DemoForm
          submit="Request quote"
          buttonClass={button}
          fields={[
            { name: "name", label: "Full name", required: true },
            { name: "email", label: "Email", type: "email", required: true },
            { name: "phone", label: "Phone or WhatsApp", type: "tel", required: true },
            { name: "parish", label: "Parish of the site", type: "select", options: parishes, required: true },
            { name: "service", label: "Service", type: "select", options: services.map((s) => s.name), required: true },
            { name: "start", label: "Preferred start" },
            { name: "details", label: "About the job", type: "textarea", required: true },
          ]}
        />
        <aside className="h-fit space-y-4 border-t-4 border-[#ea580c] bg-[#f1f5f9] p-6">
          <h2 className={`${display} text-2xl text-[#334155]`}>Contact us</h2>
          <p>{company.phone}</p>
          <p className="break-all">{company.email}</p>
          <p>{company.address}</p>
          <p>{company.hours}</p>
        </aside>
      </section>
    </>
  );
}
