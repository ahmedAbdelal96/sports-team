"use server";

import { routes } from "@/config/routes";
import { Result } from "@/types/response";
import { Role } from "@/types/role";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { RoleFormInput } from "@/utils/validators/roles.schema";
import { revalidatePath } from "next/cache";

export const updateRole = async (
  id: string,
  data: RoleFormInput,
): Promise<Result<Role>> => {
  try {
    const response = await axiosInterceptorInstance.put(`/roles/${id}`, data);
    revalidatePath(routes.role.home);
    return response.data;
  } catch (error: any) {
    return {
      status: false,
      data: null,
      message: error?.response?.data?.message || "Unexpected error",
      fieldErrors: error?.response?.data?.fieldErrors,
    };
  }
};
