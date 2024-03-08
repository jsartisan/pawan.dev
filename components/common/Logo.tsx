import Link from "next/link";

function Logo() {
  return (
    <Link className="inline-flex items-center" aria-label="Go to the homepage" href="/">
      <div
        className={`font-nunito hidden text-lg font-semibold text-[var(--color-fg)] underline underline-offset-2 md:block`}
      >
        pawan.dev
      </div>
    </Link>
  );
}

export { Logo };
