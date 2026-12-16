import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
const steps = [
  [
    'Choose your role',
    'Explore 26 roles with suggested skills, starter projects and examples written for the work you do.',
  ],
  [
    'Make each line count',
    'Turn responsibilities into specific achievements. Compare your CV with a job posting to see what you missed.',
  ],
  [
    'Send the right format',
    'Download a PDF for applications, a Word file for recruiters or plain text for online forms.',
  ],
];
export default function Features() {
  return (
    <div className="prime-site">
      <section className="section process" id="how">
        <div>
          <h2>
            From first draft
            <br />
            to <em>final PDF.</em>
          </h2>
          <p className="sub">
            Start fresh or bring your existing CV into the full editor. Your draft stays in your browser
            until you choose to sync.
          </p>
          <Link className="btn" href="/dashboard">
            Open full editor <ArrowRight className="ico" />
          </Link>
        </div>
        <div>
          {steps.map(([title, body], i) => (
            <div className="step" key={title}>
              <span>0{i + 1}</span>
              <div>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
