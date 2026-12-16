const QA = [
  ['Do I need an account?', 'No. You can pick a role, edit, preview and download without signing in. An account only adds saving your CV to the cloud so you can open it on another device.'],
  ['Where is my CV stored?', 'In your browser’s local storage on this device. If you sign in, a copy is also saved to your account. When you export a PDF, the CV is sent to the server only for the few seconds it takes to render it, and is not kept.'],
  ['Will applicant tracking systems read the PDF?', 'Yes. PDFs are rendered with real, selectable text and standard section headings. The single-column templates (Stack, Developer, Executive, Minimalist) are the safest choice for portals that parse automatically.'],
  ['What if the PDF download fails?', 'Use “Print or save as PDF” in the download dialog. It uses your browser’s own print engine, so it works even if server rendering is unavailable.'],
  ['Is the starter content mine to use?', 'It is placeholder text to edit. The review step warns you while placeholders such as “Your Name” or “Company Name” are still in the CV, so you do not send it by mistake.'],
];

export default function Faq() {
  return (
    <section id="faq" className="scroll-mt-16 mx-auto max-w-3xl px-5 py-20 sm:px-8 lg:py-28">
      <h2 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">Questions</h2>
      <div className="mt-10 divide-y divide-border border-y border-border">
        {QA.map(([q, a]) => (
          <details key={q} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-medium marker:hidden">
              {q}
              <span className="text-xl text-muted-foreground transition-transform duration-200 group-open:rotate-45" aria-hidden>+</span>
            </summary>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
