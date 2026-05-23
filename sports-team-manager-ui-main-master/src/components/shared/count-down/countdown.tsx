"use client";

import { useEffect, useState } from "react";

interface CountdownTimerProps {
  targetDate: Date;
}

export function CountdownTimer({ targetDate }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = targetDate.getTime() - new Date().getTime();

      if (difference <= 0) {
        return {
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
        };
      }

      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    };

    // Initial calculation
    setTimeLeft(calculateTimeLeft());

    // Update every second
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  // Format numbers to always have two digits
  const formatNumber = (num: number) => num.toString().padStart(2, "0");

  return (
    <div className="space-y-2">
      <p className="text-sm font-medium">Estimated time remaining:</p>
      <div className="grid grid-cols-4 gap-2 text-center">
        <div className="flex flex-col rounded-md bg-gray-100 p-2">
          <span className="text-2xl font-bold">
            {formatNumber(timeLeft.days)}
          </span>
          <span className="text-xs text-muted-foreground">Days</span>
        </div>
        <div className="flex flex-col rounded-md bg-gray-100 p-2">
          <span className="text-2xl font-bold">
            {formatNumber(timeLeft.hours)}
          </span>
          <span className="text-xs text-muted-foreground">Hours</span>
        </div>
        <div className="flex flex-col rounded-md bg-gray-100 p-2">
          <span className="text-2xl font-bold">
            {formatNumber(timeLeft.minutes)}
          </span>
          <span className="text-xs text-muted-foreground">Minutes</span>
        </div>
        <div className="flex flex-col rounded-md bg-gray-100 p-2">
          <span className="text-2xl font-bold">
            {formatNumber(timeLeft.seconds)}
          </span>
          <span className="text-xs text-muted-foreground">Seconds</span>
        </div>
      </div>
    </div>
  );
}
