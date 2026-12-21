import { createFileRoute, Outlet, useLocation } from "@tanstack/react-router";

const diplomaImage = "/certificates/university-of-galway-quantum-computing.webp";

export const Route = createFileRoute("/certificate")({
  head: () => ({
    meta: [
      { title: "Professional Diploma in Quantum Computing — Tamás Németh" },
      {
        name: "description",
        content:
          "Professional Diploma in Quantum Computing & Programming from the University of Galway, as shown on the submitted diploma.",
      },
    ],
  }),
  component: GalwayDiplomaPage,
});

function GalwayDiplomaPage() {
  const pathname = useLocation({ select: (location) => location.pathname });
  if (pathname.replace(/\/$/, "") !== "/certificate") return <Outlet />;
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
            University of Galway · December 2026
          </p>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight sm:text-4xl">
            Professional Diploma in Quantum Computing &amp; Programming
          </h1>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            NFQ Level 9 · Details shown as printed on the submitted diploma.
          </p>
        </header>
        <a
          href="https://www.universityofgalway.ie/"
          target="_blank"
          rel="noreferrer"
          aria-label="Open the University of Galway website"
          className="mx-auto block w-fit overflow-hidden rounded-md border border-border bg-white"
        >
          <img
            src={diplomaImage}
            alt="University of Galway Professional Diploma in Quantum Computing and Programming awarded to Tamás Németh"
            className="h-auto max-h-[85vh] w-auto max-w-full object-contain"
          />
        </a>
        <p className="mt-4 text-sm text-muted-foreground">
          <a
            href="https://www.universityofgalway.ie/"
            target="_blank"
            rel="noreferrer"
            className="text-primary underline underline-offset-4 hover:text-primary/80"
          >
            University of Galway website
          </a>
          {" · "}Click the diploma to open the University of Galway website.
        </p>
      </div>
    </main>
  );
}
