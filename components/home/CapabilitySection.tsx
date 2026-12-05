import { Waterline } from "@/components/brand/Waterline";
import { getConfirmedClaims } from "@/content/claims";
import { formatAddressLines, site } from "@/content/site";

export function CapabilitySection() {
  const confirmed = getConfirmedClaims();
  const address = formatAddressLines().join(", ");

  const slots = [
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
  ].filter((slot) => slot.visible);

  return (
    <section className="section-y">
      <div className="container-site space-y-8">
        <div className="max-w-2xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-mineral-600">
            Capability & evidence
          </p>
          <h2 className="font-display text-3xl font-semibold text-navy-900 sm:text-4xl">
            What we can substantiate today
          </h2>
          <Waterline />
          <p className="text-base leading-relaxed text-navy-900/75">
            Capability details publish only when verified. Unconfirmed capacity
            figures, service territories, and certifications are intentionally
            omitted.
          </p>
        </div>

        {slots.length > 0 ? (
          <dl className="grid gap-6 border-t border-stone-100 pt-8 sm:grid-cols-3">
            {slots.map((slot) => (
              <div key={slot.label} className="space-y-2">
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-mineral-600">
                  {slot.label}
                </dt>
                <dd className="text-base text-navy-900">{slot.value}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className="text-sm text-navy-900/60">
            Additional capability metrics will appear here when approved.
          </p>
        )}
      </div>
    </section>
  );
}
