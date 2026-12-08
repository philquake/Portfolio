import type { Metadata } from "next";
import { DemoForm } from "@/components/demos/DemoForm";
import { firm, practiceAreas } from "@/data/demos/law";
import { button, PageHead, serif, wrap } from "../ui";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <>
      <PageHead label="Contact" title="Request a consultation" intro="Tell us briefly what you need help with." />
      <section className={`${wrap} grid gap-12 py-16 lg:grid-cols-[1fr_20rem]`}>
        <DemoForm
          submit="Send request"
          buttonClass={button}
          fields={[
            { name: "name", label: "Full name", required: true },
            { name: "email", label: "Email", type: "email", required: true },
            { name: "phone", label: "Phone", type: "tel" },
            { name: "area", label: "Practice area", type: "select", options: [...practiceAreas.map((a) => a.name), "Not sure"], required: true },
            { name: "message", label: "How can we help?", type: "textarea", required: true },
          ]}
        />
        <aside className="h-fit space-y-4 border-t-2 border-[#b8964b] bg-[#f4f6fa] p-6">
          <h2 className={`${serif} text-xl font-semibold`}>Our office</h2>
          <p>{firm.address.join(", ")}</p>
          <p>{firm.phone}</p>
          <p className="break-all">{firm.email}</p>
          <p>{firm.hours}</p>
        </aside>
      </section>
    </>
  );
}
