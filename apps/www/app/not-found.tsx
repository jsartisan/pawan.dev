import Link from "next/link";
import { Button } from "ui/Button";

export default function NotFound() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-4 px-4">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="text-muted-foreground text-center">The page you&apos;re looking for doesn&apos;t exist.</p>
      <Link href="/">
        <Button variant="default">Go Home</Button>
      </Link>
    </div>
  );
}
