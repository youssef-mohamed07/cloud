import Link from "next/link";

const AUTHOR_URL = "https://www.youssefmohamed.dev/";

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-white/5 py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 text-center sm:flex-row sm:text-left">
        <p className="text-sm text-slate-500">
          IT436 Cloud Master — Interactive revision platform for Cloud Computing students.
        </p>
        <p className="text-sm text-slate-500">
          Made by{" "}
          <Link
            href={AUTHOR_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-slate-300 transition-colors hover:text-cyan-300"
          >
            Youssef Mohamed
          </Link>
        </p>
      </div>
    </footer>
  );
}

export const authorUrl = AUTHOR_URL;
