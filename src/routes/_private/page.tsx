import { createFileRoute } from "@tanstack/react-router";
import { useFeatureFlagEnabled, usePostHog } from "posthog-js/react";

import { FeatureNotAvailable } from "./-components/feature-not-available";
import { WelcomeMessage } from "./-components/welcome-message";

const HomePage = () => {
  const posthog = usePostHog();

  posthog.identify("daniela@test.com", {
    is_beta_tester: false,
  });

  const showWelcomeMessage = useFeatureFlagEnabled("feature-a");

  if (!showWelcomeMessage) {
    return <FeatureNotAvailable />;
  }

  return <WelcomeMessage />;
};

export const Route = createFileRoute("/_private/")({
  component: HomePage,
});
