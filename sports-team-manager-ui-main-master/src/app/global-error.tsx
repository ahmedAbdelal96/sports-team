"use client";

import { Button } from "@/components/ui/button";
import { Home, RefreshCw, Trophy } from "lucide-react";
import Link from "next/link";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen bg-[#0e1c2f] text-white flex flex-col items-center justify-center p-4">
          <div className="max-w-md w-full mx-auto text-center">
            <div className="mb-6 flex justify-center">
              <div className="h-20 w-20 rounded-full bg-red-500/20 flex items-center justify-center">
                <Trophy className="h-10 w-10 text-red-500" />
              </div>
            </div>

            <h1 className="text-3xl font-bold mb-2">Something went wrong!</h1>

            <div className="bg-white/10 rounded-lg p-4 mb-6 border border-white/10">
              <p className="text-white/80 mb-2">
                We have encountered an unexpected error in the application.
              </p>
              <p className="text-white/60 text-sm">
                Error digest: {error.digest}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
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
                  className="border-white/20 hover:bg-white/10"
                >
                  <Home className="mr-2 h-4 w-4" />
                  Return home
                </Button>
              </Link>
            </div>
          </div>

          <div className="mt-12 text-white/40 text-sm">
            <p>If this problem persists, please contact support.</p>
          </div>
        </div>
      </body>
    </html>
  );
}
