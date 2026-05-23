import { Clock } from "lucide-react";

export default function MaintenancePageWithClientCountdown() {
  // Set your target date here - this example is 24 hours from now
  const targetDate = new Date("2025-04-12T23:59:59Z"); // Adjust this date as needed

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-gray-50 p-4 text-center">
      <div className="mx-auto w-full max-w-md space-y-8 rounded-xl bg-white p-6 shadow-lg sm:p-8 md:max-w-lg">
        <div className="space-y-2">
          <div className="flex justify-center">
            {/* Replace with your logo */}
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              <Clock className="h-6 w-6 text-primary" />
            </div>
          </div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            We&apos;ll be back soon
          </h1>
          <p className="text-muted-foreground">
            We&apos;re currently performing scheduled maintenance on our
            website. We&apos;ll be back online shortly. Thank you for your
            patience.
          </p>
        </div>

        {/* Client Countdown Timer */}
        {/* <CountdownTimer targetDate={targetDate} /> */}

        <div className="space-y-4">
          {/* <div className="flex flex-col space-y-2 rounded-lg border p-4">
            <p className="text-sm font-medium">Need immediate assistance?</p>
            <Link
              href="mailto:support@example.com"
              className="inline-flex items-center text-sm text-primary hover:underline"
            >
              <Mail className="mr-1 h-4 w-4" />
              support@example.com
            </Link>
          </div> */}

          <div className="text-sm text-muted-foreground">
            <p>
              Expected completion:{" "}
              <time dateTime="2025-04-12T23:59:59Z">April 13, 2025</time>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
