import { Button } from "@/components/brand/Button";
import { PageHeader } from "@/components/brand/PageHeader";

export default function NotFound() {
  return (
    <main id="main-content">
      <PageHeader
        index="00"
        label="Missing"
        title="This page"
        accent="is not here."
      >
        <p>
          The page you requested is not available. Return home or start a
          business enquiry.
        </p>
        <div className="flex flex-col gap-3 pt-2 sm:flex-row">
          <Button href="/" variant="inverse">
            Back to home
          </Button>
          <Button href="/business-enquiries" variant="ghost">
            Start a conversation
          </Button>
        </div>
      </PageHeader>
    </main>
  );
}
