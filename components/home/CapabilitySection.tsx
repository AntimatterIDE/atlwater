import { SectionIntro } from "@/components/brand/SectionIntro";
import { SpecPanel } from "@/components/brand/SpecPanel";
import { getConfirmedClaims } from "@/content/claims";
import { formatAddressLines, site } from "@/content/site";

export function CapabilitySection() {
  const confirmed = getConfirmedClaims();
  const address = formatAddressLines().join(", ");

  const rows = [
    {
      label: "Operating location",
      value: address,
      visible: confirmed.some((c) => c.id === "location-chatsworth"),
    },
    {
      label: "Product category",
      value: "Natural spring water / bottled water products",
      visible: confirmed.some((c) => c.id === "category-spring-water"),
    },
    {
      label: "Direct contact",
      value: site.phone.display,
      visible: confirmed.some((c) => c.id === "phone-primary"),
    },
  ]
    .filter((slot) => slot.visible)
    .map(({ label, value }) => ({ label, value }));

  return (
    <section className="section-y bg-ice">
      <div className="container-site grid gap-12 sm:grid-cols-2 sm:gap-16">
        <SectionIntro
          index="05"
          label="Capability"
          title="What we can"
          accent="substantiate today"
        >
          <p>
            Capability details publish only when verified. Unconfirmed capacity
            figures, service territories, and certifications are intentionally
            omitted.
          </p>
        </SectionIntro>

        {rows.length > 0 ? (
          <SpecPanel title="Confirmed" rows={rows} />
        ) : (
          <p className="text-sm text-ink/55">
            Additional capability metrics will appear here when approved.
          </p>
        )}
      </div>
    </section>
  );
}
