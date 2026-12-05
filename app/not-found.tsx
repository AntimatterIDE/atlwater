import { Button } from "@/components/brand/Button";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="container-site flex flex-1 flex-col items-start justify-center gap-6 bg-ice py-28"
    >
      <p className="eyebrow">404</p>
      <h1 className="font-display text-[clamp(3rem,7vw,5rem)] leading-[0.92] text-ink">
        Page not found
      </h1>
      <p className="max-w-md text-base text-ink/65">
        The page you requested is not available. Return home or start a business
        enquiry.
      </p>
      <div className="flex flex-wrap gap-3 pt-2">
        <Button href="/">Back to home</Button>
        <Button href="/business-enquiries" variant="secondary">
          Discuss Your Water Needs
        </Button>
      </div>
    </main>
  );
}
