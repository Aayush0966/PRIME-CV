import Link from 'next/link';
import Brand from '@/components/ui/Brand';
export default function Footer() {
  return (
    <div className="prime-site">
      <footer className="row">
        <a className="brand" href="#top">
          <Brand />
        </a>
        <div className="tools">
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}
