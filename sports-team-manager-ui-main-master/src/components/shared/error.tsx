"use client"; // Error boundaries must be Client Components

import { useEffect } from "react";
import { FaBan } from "react-icons/fa";
import { Button } from "../ui/button";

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
    <div className="flex items-stretch bg-white rounded-2xl shadow-lg border">
      {/* Left Section */}
      <div className="flex items-center justify-center bg-red-500 text-white rounded-l-2xl w-24">
        <FaBan className="text-white text-6xl" />
      </div>

      {/* Right Section */}
      <div className="flex flex-col items-center justify-center w-full p-6">
        <h1 className="text-4xl font-bold text-gray-800">ERROR</h1>
        <p className="text-gray-600 text-center mt-2">
          Error Loading Something. Please try again later.
        </p>
        <Button
          className="bg-red-500 text-white px-8 py-2 mt-4 rounded-full hover:bg-red-600"
          size="lg"
          onClick={reset}
        >
          Try Again
        </Button>
      </div>
    </div>
  );
}
