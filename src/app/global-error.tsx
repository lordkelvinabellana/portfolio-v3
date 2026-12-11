"use client";

import NextError from "next/error";
import { startAnalytics } from "@/lib/analytics";
import { useEffect } from "react";

export default function GlobalError({
  error,
}: Readonly<{
  error: Error & { digest?: string };
  reset: () => void;
}>) {
  useEffect(() => {
    startAnalytics()
      .then((posthog) => posthog?.captureException(error))
      .catch(() => {});
  }, [error]);

  return (
    <html lang="en">
      <body>
        <NextError statusCode={0} />
      </body>
    </html>
  );
}
