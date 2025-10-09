import { Icons } from "@/components/ui";

export const FeatureNotAvailable = () => {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center text-center">
      <Icons.Ban className="text-muted-foreground h-14 w-14" />

      <h2 className="mb-2 text-xl font-semibold">Feature not available</h2>
    </div>
  );
};
