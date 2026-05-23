"use client";

import { createContract } from "@/actions/contracts/create-contract";
import { updateContract } from "@/actions/contracts/update-contract";
import { useTranslation } from "@/app/i18n/client";
import { FormFile } from "@/components/shared/fields/form-file";
import { FormInput } from "@/components/shared/fields/form-input";
import { FormSelect } from "@/components/shared/fields/form-select";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { Contract } from "@/types/contract";
import { Team } from "@/types/team";
import {
  ContractFormInput,
  ContractFormSchema,
} from "@/utils/validators/contract.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { ReloadIcon } from "@radix-ui/react-icons";
import { useMemo, useTransition } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

export const ContractForm = ({
  record,
  lang,
  userId,
  onOpenChange,
  teams,
}: {
  record?: Contract;
  userId: string;
  lang: string;
  onOpenChange: (open: boolean) => void;
  teams: Team[];
}) => {
  const [isSubmitting, startSubmitTransition] = useTransition();
  const { t } = useTranslation(lang, "form");

  const onSubmit = async (data: ContractFormInput) => {
    startSubmitTransition(async () => {
      const formData = new FormData();

      // Add form data
      formData.append("teamId", data.teamId);
      formData.append("userId", userId);
      formData.append("totalDues", data.totalDues.toString());

      // Add document files
      if (data.documents && data.documents.length > 0) {
        for (let i = 0; i < data.documents.length; i++) {
          formData.append("documents", data.documents[i]);
        }
      }

      let res;
      if (record) {
        res = await updateContract(record.id, formData, userId);
      } else {
        res = await createContract(formData, userId);
      }

      if (!res.status) {
        toast.error(res.message);
        return;
      }

      onOpenChange(false);
      toast.success(t("form-success"));
    });
  };

  const defaultValues = useMemo<ContractFormInput>(() => {
    return {
      teamId: "",
      userId: userId,
      totalDues: 0,
      documents: [],
      ...(record
        ? {
            teamId: record.team?.id || "",
            totalDues: record.totalDues || 0,
          }
        : {}),
    };
  }, [record, userId]);

  const form = useForm<ContractFormInput>({
    resolver: zodResolver(ContractFormSchema),
    defaultValues,
  });

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="grid grid-cols-1 gap-4 md:grid-cols-2"
      >
        <div className="col-span-full">
          <FormSelect<ContractFormInput>
            fieldName="teamId"
            label="form-team"
            lang={lang}
            options={teams.map((team) => ({
              value: team.id,
              label: team.name,
            }))}
            placeholder="form-select-team"
            required
          />
        </div>
        <div className="col-span-full">
          <FormInput<ContractFormInput>
            fieldName="totalDues"
            label="form-total-dues"
            type="number"
            lang={lang}
            placeholder="form-total-dues-placeholder"
            required
          />
        </div>

        <div className="col-span-full">
          <FormFile
            fieldName="documents"
            label="form-documents"
            lang={lang}
            maxFiles={5}
          />
        </div>

        <div className="flex justify-end gap-2 col-span-full">
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting && <ReloadIcon className="mx-2 animate-spin" />}
            {record ? t("form-update") : t("form-submit")}
          </Button>
        </div>
      </form>
    </Form>
  );
};
