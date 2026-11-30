import { createFileRoute } from "@tanstack/react-router";

const certificateImage = "/certificates/heisenberg-institute-quantum-computing.webp";

export const Route = createFileRoute("/certificate")({
  head: () => ({
    meta: [
      { title: "Professional Certificate in Quantum Computing — Tamás Németh" },
      {
        name: "description",
        content: "Professional Certificate in Quantum Computing awarded to Tamás Németh.",
      },
    ],
  }),
  component: CertificatePage,
});

function CertificatePage() {
  return (
    <main className="min-h-screen bg-background px-5 py-10 text-foreground sm:px-8 sm:py-16">
      <div className="mx-auto max-w-5xl">
        <a
          href="/#certifications"
          className="text-sm text-primary underline underline-offset-4 hover:text-primary/80"
        >
          Back to certifications
        </a>
        <header className="mb-8 mt-8 border-b border-border pb-6">
          <p className="font-mono text-xs uppercase tracking-wider text-primary">
            Quantum Computing Certificate
          </p>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight sm:text-4xl">
            Professional Certificate in Quantum Computing
          </h1>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Heisenberg Institute for AI and Quantum Computing · Issued December 15, 2025 ·
            Credential ID HI-2025-NT9482
          </p>
        </header>
        <a
          href={certificateImage}
          target="_blank"
          rel="noreferrer"
          aria-label="Open certificate image in full size"
          className="block overflow-hidden rounded-md border border-border bg-card"
        >
          <img
            src={certificateImage}
            alt="Professional Certificate in Quantum Computing awarded to Tamás Németh"
            className="h-auto w-full"
          />
        </a>
        <p className="mt-4 text-sm text-muted-foreground">
          Issued by{" "}
          <a
            href="https://heisenberginstitute.com/certificate-verification/"
            target="_blank"
            rel="noreferrer"
            className="text-primary underline underline-offset-4 hover:text-primary/80"
          >
            Heisenberg Institute · Certificate verification
          </a>
        </p>
      </div>
    </main>
  );
}
