"use client";
import { fetcher } from "@/utils/fetcher";
import { useSession } from "next-auth/react";
import useSWR from "swr";

export function useMatches(seasonId: string) {
  const { data: session } = useSession();
  const { data: dataResponse, error } = useSWR(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/match/season/${seasonId}`,
    (url) => fetcher(url, session.token)
  );
  return {
    dataResponse,
    error,
  };
}
