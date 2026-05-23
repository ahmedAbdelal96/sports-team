"use client";

import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useCallback, useEffect, useRef, useState } from "react";

interface TimePickerProps {
  onChange?: (time: string) => void;
  defaultValue?: string;
}

export function TimePickerString({ onChange, defaultValue }: TimePickerProps) {
  const [hour, setHour] = useState<string>("12");
  const [minute, setMinute] = useState<string>("00");
  const [period, setPeriod] = useState<"AM" | "PM">("AM");
  const [time24h, setTime24h] = useState<string>("00:00");

  const initialRenderRef = useRef(true);

  // Initialize with default value if provided
  const stableOnChange = useCallback(onChange, []);

  useEffect(() => {
    let hour24 = Number.parseInt(hour, 10);

    if (period === "PM" && hour24 < 12) {
      hour24 += 12;
    } else if (period === "AM" && hour24 === 12) {
      hour24 = 0;
    }

    const formattedHour = hour24.toString().padStart(2, "0");
    const formattedTime = `${formattedHour}:${minute}`;

    setTime24h(formattedTime);

    if (stableOnChange && !initialRenderRef.current) {
      stableOnChange(formattedTime);
    }

    if (initialRenderRef.current) {
      initialRenderRef.current = false;
    }
  }, [hour, minute, period, stableOnChange]);

  // Convert to 24-hour format whenever hour, minute, or period changes
  useEffect(() => {
    let hour24 = Number.parseInt(hour, 10);

    if (period === "PM" && hour24 < 12) {
      hour24 += 12;
    } else if (period === "AM" && hour24 === 12) {
      hour24 = 0;
    }

    const formattedHour = hour24.toString().padStart(2, "0");
    const formattedTime = `${formattedHour}:${minute}`;

    // Only update if the time has actually changed
    if (formattedTime !== time24h) {
      setTime24h(formattedTime);

      // Use a ref to track if this is the initial render
      if (initialRenderRef.current) {
        initialRenderRef.current = false;
      } else if (onChange) {
        onChange(formattedTime);
      }
    }
  }, [hour, minute, period, time24h, onChange]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col space-y-1.5">
        <Label htmlFor="time">Time</Label>
        <div className="flex items-center space-x-2">
          <Select value={hour} onValueChange={setHour}>
            <SelectTrigger className="w-[70px]">
              <SelectValue placeholder="Hour" />
            </SelectTrigger>
            <SelectContent>
              {Array.from({ length: 12 }, (_, i) => (i + 1).toString()).map(
                (h) => (
                  <SelectItem key={h} value={h}>
                    {h}
                  </SelectItem>
                )
              )}
            </SelectContent>
          </Select>
          <span className="text-center">:</span>
          <Select value={minute} onValueChange={setMinute}>
            <SelectTrigger className="w-[70px]">
              <SelectValue placeholder="Min" />
            </SelectTrigger>
            <SelectContent>
              {Array.from({ length: 60 }, (_, i) =>
                i.toString().padStart(2, "0")
              ).map((m) => (
                <SelectItem key={m} value={m}>
                  {m}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            value={period}
            onValueChange={(value) => setPeriod(value as "AM" | "PM")}
          >
            <SelectTrigger className="w-[70px]">
              <SelectValue placeholder="AM/PM" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="AM">AM</SelectItem>
              <SelectItem value="PM">PM</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="text-sm text-muted-foreground">
        24-hour format: <span className="font-medium">{time24h}</span>
      </div>
    </div>
  );
}
