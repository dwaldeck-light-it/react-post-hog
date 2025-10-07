import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";

import { getAuthStoreState } from "@/stores";

const PrivateLayout = () => {
  return (
    <div>
      <main className="flex flex-col gap-4 p-4">
        <Outlet />
      </main>
    </div>
  );
};

export const Route = createFileRoute("/_private")({
  beforeLoad: ({ location }) => {
    const { token } = getAuthStoreState();

    if (!token) {
      throw redirect({ to: "/login", search: { redirect: location.href } });
    }
  },
  component: PrivateLayout,
});
