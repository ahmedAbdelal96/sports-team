"use client";

import { Button } from "@/components/ui/button";
import { AlertTriangle, Home, RefreshCw } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center p-4 my-12">
      <div className="max-w-md w-full mx-auto">
        <div className="bg-[#1e293b] rounded-xl border border-white/10 overflow-hidden">
          <div className="bg-red-500/10 p-4 border-b border-white/10 flex items-center">
            <AlertTriangle className="h-5 w-5 text-red-500 mr-2" />
            <h2 className="text-lg font-bold text-white">
              Something went wrong
            </h2>
          </div>

          <div className="p-6">
            <p className="text-white/80 mb-6">
              We encountered an error while trying to process your request. This
              is likely a temporary issue that can be resolved by trying again.
            </p>

            {error.digest && (
              <div className="bg-white/5 rounded p-3 mb-6 text-white/60 text-sm font-mono">
                Error ID: {error.digest}
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={() => reset()}
                className="bg-[#38bdf8] hover:bg-[#0ea5e9] text-[#0e1c2f] font-bold"
              >
                <RefreshCw className="mr-2 h-4 w-4" />
                Try again
              </Button>

              <Link href="/">
                <Button
                  variant="outline"
                  className="border-white/20 hover:bg-white/10 w-full sm:w-auto"
                >
                  <Home className="mr-2 h-4 w-4" />
                  Return home
                </Button>
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center">
          <p className="text-white/60 text-sm">
            If this problem persists, please contact our support team.
          </p>
        </div>
      </div>
    </div>
  );
}
