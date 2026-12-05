import { Button } from "@/components/brand/Button";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="container-site flex flex-1 flex-col items-start justify-center gap-6 py-24"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-mineral-600">
        404
      </p>
      <h1 className="font-display text-4xl font-semibold text-navy-900">
        Page not found
      </h1>
      <p className="max-w-md text-base text-navy-900/75">
        The page you requested is not available. Return home or start a business
        enquiry.
      </p>
      <div className="flex flex-wrap gap-3">
        <Button href="/">Back to home</Button>
        <Button href="/business-enquiries" variant="secondary">
          Discuss Your Water Needs
        </Button>
      </div>
    </main>
  );
}
