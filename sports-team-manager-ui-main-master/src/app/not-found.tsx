"use client";

import { Button } from "@/components/ui/button";
import { ArrowLeft, Home, Search, Trophy } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0e1c2f] text-white flex flex-col">
      {/* Header */}
      <header className="w-full bg-[#0e1c2f]/90 backdrop-blur-sm border-b border-white/10">
        <div className="container mx-auto px-4">
          <div className="flex items-center h-16">
            <Link href="/" className="flex items-center">
              <Trophy className="h-8 w-8 text-[#38bdf8] mr-2" />
              <span className="text-2xl font-extrabold tracking-tight">
                TEAM<span className="text-[#38bdf8]">PRO</span>
              </span>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center p-4">
        <div className="max-w-md w-full mx-auto text-center">
          <div className="relative mb-8">
            <div className="text-[180px] font-extrabold text-[#38bdf8]/10 leading-none">
              404
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <Search className="h-24 w-24 text-[#38bdf8]/50" />
            </div>
          </div>

          <h1 className="text-3xl font-bold mb-4">Page Not Found</h1>

          <p className="text-white/80 mb-8">
            The page you are looking for doesnot exist or has been moved. Maybe
            you were looking for one of our popular features?
          </p>

          <div className="grid grid-cols-2 gap-4 mb-8">
            {[
              { name: "Dashboard", href: "/dashboard" },
              { name: "Team Roster", href: "/roster" },
              { name: "Schedule", href: "/schedule" },
              { name: "Analytics", href: "/analytics" },
            ].map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="bg-white/10 hover:bg-white/20 border border-white/10 rounded-lg p-3 text-center transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/">
              <Button className="bg-[#38bdf8] hover:bg-[#0ea5e9] text-[#0e1c2f] font-bold w-full sm:w-auto">
                <Home className="mr-2 h-4 w-4" />
                Return to Home
              </Button>
            </Link>

            <Button
              onClick={() => window.history.back()}
              variant="outline"
              className="border-white/20 hover:bg-white/10 w-full sm:w-auto"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Go Back
            </Button>
          </div>
        </div>
      </main>

      <footer className="py-6 border-t border-white/10">
        <div className="container mx-auto px-4 text-center text-white/40 text-sm">
          <p>© {new Date().getFullYear()} TeamPro. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
