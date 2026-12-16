import { ArrowRight, FileText, LayoutGrid } from 'lucide-react';
import Link from 'next/link';
import PaperWaves from '@/components/ui/PaperWaves';
import Header from './Header';
import Tablet from './Tablet';
export default function Hero() {
  return (
    <div className="prime-site">
      <div className="hero">
        <Header />
        <section className="intro">
          <span className="eyebrow">
            <FileText className="ico" />
            Free CV builder · No sign-up
          </span>
          <h1>
            A CV worth <em>reading.</em>
          </h1>
          <p>
            Start with your role, tailor the details, and download a polished CV. All in one place,
            completely free.
          </p>
          <div className="actions">
            <Link className="btn hot" href="/dashboard">
              Build my CV <ArrowRight className="ico" />
            </Link>
            <a className="btn white" href="#templates">
              <LayoutGrid className="ico" />
              View templates
            </a>
          </div>
        </section>
        <PaperWaves className="land" />
        <Tablet />
      </div>
    </div>
  );
}
