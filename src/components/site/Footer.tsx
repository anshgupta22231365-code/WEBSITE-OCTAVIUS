export function Footer() {
  return (
    <footer className="border-t border-white/5 px-6 py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 md:flex-row">
        <div className="flex items-center gap-2">
          <div className="size-6 rounded bg-gradient-to-br from-electric to-amethyst" />
          <span className="text-sm font-semibold uppercase tracking-wider text-white">
            Octavius AI
          </span>
        </div>
        <div className="flex flex-wrap justify-center gap-8 text-xs font-medium text-slate-500">
          <a href="#" className="transition-colors hover:text-white">
            Privacy Policy
          </a>
          <a href="#" className="transition-colors hover:text-white">
            Terms of Service
          </a>
          <a href="#" className="transition-colors hover:text-white">
            Twitter
          </a>
          <a href="#" className="transition-colors hover:text-white">
            LinkedIn
          </a>
        </div>
        <p className="text-xs text-slate-600">
          © {new Date().getFullYear()} Octavius Systems Inc.
        </p>
      </div>
    </footer>
  );
}
