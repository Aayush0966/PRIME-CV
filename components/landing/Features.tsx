const FEATURES = [
  { t: 'See every change as you type', d: 'The preview is the real template, with dashed lines showing where an A4 export will break across pages.' },
  { t: 'Download in the format the portal wants', d: 'PDF in A4 pages or one long page, a Word file for recruiters who edit, plain text and Markdown for paste-in forms, and a JSON backup.' },
  { t: 'Check it before you send it', d: 'A built-in review flags placeholders, weak bullets and missing numbers. Paste a job posting to see which of its key terms your CV already covers.' },
  { t: 'Edit like a document, undo like one too', d: 'Entries open in place, reorder with a click and every change, including deleting a role, is one Ctrl+Z away.' },
  { t: 'Private unless you decide otherwise', d: 'Everything is saved in your browser. Sign in only if you want your CV available on other devices; nothing is required to build or download.' },
  { t: 'Optional AI drafting', d: 'Where the server has an AI provider configured, you can draft a summary or achievement bullets. Suggested numbers arrive as [brackets] so you must put in the real ones.' },
];

export default function Features() {
  return (
    <section id="features" className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <h2 className="max-w-2xl font-display text-4xl font-semibold tracking-tight sm:text-5xl">Built for getting the CV done</h2>
        <dl className="mt-12 grid gap-x-14 gap-y-10 md:grid-cols-2">
          {FEATURES.map((f) => (
            <div key={f.t} className="border-t border-foreground/80 pt-4">
              <dt className="text-[17px] font-semibold">{f.t}</dt>
              <dd className="mt-1.5 text-[15px] leading-relaxed text-muted-foreground">{f.d}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
