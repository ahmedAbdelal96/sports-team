import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import useSeasons from "@/hooks/fetch/useSeasons";
import { Season } from "@/types/season";
import { formatDate } from "@/utils/format-date";
import { useEffect } from "react";
import { Skeleton } from "../ui/skeleton";

interface SeasonSelectorProps {
  value: string | undefined;
  onChange: (value: string) => void;
  lang: string;
  className?: string;
  disabled?: boolean;
}

export function SeasonSelector({
  value,
  onChange,
  lang,
  className,
  disabled = false,
}: SeasonSelectorProps) {
  const seasonsQuery = useSeasons("seasons");
  console.log(seasonsQuery.data);
  // Select the current season as default (if none is selected yet)
  useEffect(() => {
    if (!value && seasonsQuery.data?.length > 0 && !seasonsQuery.isLoading) {
      // Find current season or get the latest one
      const now = new Date();
      const currentSeason =
        seasonsQuery.data.find(
          (season: Season) =>
            new Date(season.startDate) <= now && new Date(season.endDate) >= now
        ) || seasonsQuery.data[0];

      if (currentSeason) {
        onChange(currentSeason.id);
      }
    }
  }, [seasonsQuery, value, onChange]);

  if (seasonsQuery.isLoading) {
    return <Skeleton className="w-full h-10" />;
  }

  return (
    <Select
      value={value}
      onValueChange={onChange}
      disabled={disabled || seasonsQuery.isLoading}
      defaultValue={value}
    >
      <SelectTrigger className={className}>
        <SelectValue placeholder="Select season" />
      </SelectTrigger>
      <SelectContent>
        {(seasonsQuery?.data ?? []).map((season: Season) => (
          <SelectItem key={season.id} value={season.id}>
            {season.name} ({formatDate(season.startDate, "MMM YYYY", lang)} -{" "}
            {formatDate(season.endDate, "MMM YYYY", lang)})
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
