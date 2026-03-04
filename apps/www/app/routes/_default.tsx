import { Outlet, createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_default")({
  component: DefaultLayout,
});

function DefaultLayout() {
  return (
    <main className="h-full grow">
      <Outlet />
    </main>
  );
}
