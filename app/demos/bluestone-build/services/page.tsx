import type { Metadata } from "next";
import { PageHead, QuoteBanner, ServiceGrid, wrap } from "../ui";

export const metadata: Metadata = { title: "Services" };

export default function Services() {
  return (
    <>
      <PageHead title="Services" intro="One team from drawings to upkeep." image="/images/demos/build/construction.jpg" />
      <section className={`${wrap} pb-20 pt-6`}>
        <ServiceGrid heading="h2" />
      </section>
      <QuoteBanner />
    </>
  );
}
