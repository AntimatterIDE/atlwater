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
    <section className="section-y bg-ice">
      <div className="container-site space-y-10">
        <div className="max-w-2xl space-y-5">
          <p className="eyebrow">Capability & evidence</p>
          <h2 className="font-display text-[clamp(2.3rem,4.5vw,3.8rem)] leading-[0.95] text-ink">
            What we can
            <span className="block">substantiate today</span>
          </h2>
          <Waterline />
          <p className="text-base leading-relaxed text-ink/70 sm:text-lg">
            Capability details publish only when verified. Unconfirmed capacity
            figures, service territories, and certifications are intentionally
            omitted.
          </p>
        </div>

        {slots.length > 0 ? (
          <dl className="grid gap-0 border-t border-ink/12 sm:grid-cols-3">
            {slots.map((slot) => (
              <div
                key={slot.label}
                className="border-b border-ink/12 py-8 sm:border-b-0 sm:border-r sm:px-6 sm:py-10 sm:first:pl-0 sm:last:border-r-0 sm:last:pr-0"
              >
                <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-mineral">
                  {slot.label}
                </dt>
                <dd className="mt-4 font-display text-2xl leading-snug text-ink">
                  {slot.value}
                </dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className="text-sm text-ink/55">
            Additional capability metrics will appear here when approved.
          </p>
        )}
      </div>
    </section>
  );
}
