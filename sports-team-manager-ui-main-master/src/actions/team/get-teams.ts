"use server";
import { Result } from "@/types/response";
import { Team } from "@/types/team";
import axiosInterceptorInstance from "@/utils/axiosConfig";

export const getTeams = async (
  searchParams?: any
): Promise<
  Result<{
    data: Team[];
    pageCount: number;
  }>
> => {
  try {
    const response = await axiosInterceptorInstance.get(`/team`, {
      params: searchParams,
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};
