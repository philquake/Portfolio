import type { Metadata } from "next";
import { AreaGrid, ConsultBanner, PageHead, wrap } from "../ui";

export const metadata: Metadata = { title: "Practice Areas" };

export default function PracticeAreas() {
  return (
    <>
      <PageHead label="What we do" title="Practice areas" intro="Choose an area to see the kinds of matter we handle and who handles them." />
      <section className={`${wrap} pb-20 pt-6`}>
        <AreaGrid heading="h2" />
      </section>
      <ConsultBanner />
    </>
  );
}
