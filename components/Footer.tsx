import { personal } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left: name + copyright */}
        <div>
          <p className="font-headline font-bold text-on-surface text-sm">
            {personal.name}
          </p>
          <p className="text-xs text-on-surface-variant mt-1 font-label">
            &copy; {year} All rights reserved.
          </p>
        </div>

        {/* Right: social links */}
        <div className="flex items-center gap-6">
          <a
            href={personal.linkedin}
            className="flex items-center gap-1.5 text-sm text-on-surface-variant hover:text-primary transition-colors font-label"
          >
            <span className="material-symbols-outlined text-base">person</span>
            LinkedIn
          </a>
          <a
            href={personal.twitter}
            className="flex items-center gap-1.5 text-sm text-on-surface-variant hover:text-primary transition-colors font-label"
          >
            <span className="material-symbols-outlined text-base">chat</span>
            Twitter
          </a>
          <a
            href={personal.medium}
            className="flex items-center gap-1.5 text-sm text-on-surface-variant hover:text-primary transition-colors font-label"
          >
            <span className="material-symbols-outlined text-base">article</span>
            Medium
          </a>
        </div>
      </div>
    </footer>
  );
}
