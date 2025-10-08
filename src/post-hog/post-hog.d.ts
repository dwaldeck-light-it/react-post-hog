declare module "posthog-js/react" {
  import type { ComponentType, ReactNode } from "react";
  import type { PostHog } from "posthog-js";

  export type PostHogProviderProps = {
    client: PostHog;
    children?: ReactNode;
  };

  export const PostHogProvider: ComponentType<PostHogProviderProps>;
  export function usePostHog(): PostHog | undefined;

  export function useFeatureFlagEnabled(flag: string, distinctId?: string): boolean;
}
