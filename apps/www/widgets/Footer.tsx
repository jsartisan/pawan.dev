import { Logo } from "~/shared/ui/Logo";

export function Footer() {
  return (
    <footer className="px-4 py-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2">
            <Logo className="h-5 w-5" />
            <span className="text-sm font-medium">Portfolio</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
