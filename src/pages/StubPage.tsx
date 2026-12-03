export default function StubPage({ title }: { title: string }) {
  return (
    <div className="max-w-6xl mx-auto pt-space-xl flex flex-col gap-space-lg">
      <div className="np-card-enter rounded-xl border border-surface-container-high bg-surface-container-low p-space-lg flex flex-col gap-space-sm items-start">
        <span className="material-symbols-outlined text-primary text-3xl">construction</span>
        <h1 className="font-headline-lg text-headline-lg text-on-surface">{title}</h1>
        <p className="font-body-sm text-body-sm text-on-surface-variant max-w-xl">
          This page still lives in the original static HTML prototype and hasn't been migrated to React + TypeScript
          yet. It's wired up here as a placeholder route so the app's navigation and structure are already in place
          for when it is.
        </p>
      </div>
    </div>
  );
}
