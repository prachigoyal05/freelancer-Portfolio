export default function Footer() {
  return (
    <footer className="border-t border-line/60">
      <div className="container-px mx-auto py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <a href="#top" className="font-display text-base tracking-wide text-bone">
          PRACHI <span className="text-copper">GOYAL</span>
        </a>
        <p className="text-xs text-bone-muted tracking-wide text-center sm:text-right">
          © {new Date().getFullYear()} Prachi Goyal — Web Development &amp; Digital Solutions
        </p>
      </div>
    </footer>
  );
}
