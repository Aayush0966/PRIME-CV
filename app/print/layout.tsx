import './print.css';

/**
 * Minimal layout for the print route.
 *
 * It deliberately renders no app chrome (no sidebar, header, toaster or theme
 * toggle). The root layout still provides <html>/<body> and the font CSS
 * variables, so Tailwind utilities and embedded fonts are available here.
 */
export default function PrintLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
