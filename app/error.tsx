"use client";

import { useEffect } from "react";
import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Scholar's Book runtime boundary caught error:", error);
  }, [error]);

  return (
    <div className="min-h-screen pt-32 pb-20 px-4 flex items-center justify-center radial-lavender-hero text-center">
      <div className="max-w-md w-full space-y-6">
        <div className="w-16 h-16 rounded-full mocha-surface border border-platinum/40 text-lavender flex items-center justify-center mx-auto">
          <AlertCircle className="w-8 h-8 stroke-[2.2]" />
        </div>

        <div className="space-y-2">
          <span className="font-mono text-xs uppercase tracking-widest text-lavender block">
            System Alert • Runtime Boundary
          </span>
          <h1 className="chrome-heading text-3xl sm:text-4xl">
            Unexpected Pause
          </h1>
          <p className="text-sm text-platinum/85 leading-relaxed">
            Our frontend runtime encountered an issue rendering this section. Your in-memory data remains protected.
          </p>
        </div>

        <div className="pt-4 flex justify-center gap-3">
          <Button
            variant="lavender"
            size="md"
            onClick={() => reset()}
            leftIcon={<RefreshCw className="w-4 h-4" />}
          >
            Try Again
          </Button>
        </div>
      </div>
    </div>
  );
}
