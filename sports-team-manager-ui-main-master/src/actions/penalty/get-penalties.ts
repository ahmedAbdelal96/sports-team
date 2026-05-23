"use server";

import { Penalty } from "@/types/penalty";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";

type PenaltiesData = {
  data: Penalty[];
  pageCount: number;
  warnings: number;
  suspensions: number;
  fines: number;
};
export const getPenalties = async (
  searchParams?: any,
): Promise<Result<PenaltiesData>> => {
  try {
    const response = await axiosInterceptorInstance.get(`/penalty`, {
      params: searchParams,
    });
    const payload = response.data || {};
    const listPayload = Array.isArray(payload.data)
      ? payload
      : payload.data || {};
    return {
      ...response.data,
      data: {
        data:
          listPayload.data || (Array.isArray(payload.data) ? payload.data : []),
        pageCount: listPayload.pageCount || payload.pageCount || 0,
        warnings: listPayload.warnings || payload.warnings || 0,
        suspensions: listPayload.suspensions || payload.suspensions || 0,
        fines: listPayload.fines || payload.fines || 0,
      },
    };
  } catch (error: any) {
    return {
      status: false,
      message: error?.response?.data?.message || "Failed to get penalties",
      data: {
        data: [],
        pageCount: 0,
        warnings: 0,
        suspensions: 0,
        fines: 0,
      },
      fieldErrors: error?.response?.data?.fieldErrors,
    };
  }
};
