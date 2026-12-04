import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The GHL Coach" },
      {
        name: "description",
        content: "The GHL Coach — coaching, resources, and guidance.",
      },
      { property: "og:title", content: "The GHL Coach" },
      {
        property: "og:description",
        content: "The GHL Coach — coaching, resources, and guidance.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-5xl items-center justify-center px-6 py-10">
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            The GHL Coach
          </h1>
        </div>
      </header>
    </div>
  );
}
