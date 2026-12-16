const QA = [
  [
    'Does the homepage demo save my details?',
    'The sample resets on refresh. The full editor starts from your selected role or your saved CV. Sample edits stay on this page.',
  ],
  [
    'Do I need an account?',
    'No. You can pick a role, edit, preview and download without signing in. An account only adds saving your CV to the cloud so you can open it on another device.',
  ],
  [
    'Where is my CV stored?',
    'In your browser’s local storage on this device. If you sign in, a copy is also saved to your account. When you export a PDF, the CV is sent to the server only for the few seconds it takes to render it, and is not kept.',
  ],
  [
    'Will applicant tracking systems read the PDF?',
    'Yes. PDFs are rendered with real, selectable text and standard section headings. The single-column templates (Stack, Developer, Executive, Minimalist) are the safest choice for portals that parse automatically.',
  ],
  [
    'What if the PDF download fails?',
    'Use “Print or save as PDF” in the download dialog. It uses your browser’s own print engine, so it works even if server rendering is unavailable.',
  ],
  [
    'Is the starter content mine to use?',
    'It is placeholder text to edit. The review step warns you while placeholders such as “Your Name” or “Company Name” are still in the CV, so you do not send it by mistake.',
  ],
];

export default function Faq() {
  return (
    <div className="prime-site">
      <section className="section faq" id="faq">
        <h2>
          A few <em>answers.</em>
        </h2>
        <div>
          {QA.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
