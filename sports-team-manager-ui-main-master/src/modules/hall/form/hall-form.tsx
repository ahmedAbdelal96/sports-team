"use client";
import { createHall } from "@/actions/hall/create-hall";
import { updateHall } from "@/actions/hall/update-hall";
import { useTranslation } from "@/app/i18n/client";
import { FormFile } from "@/components/shared/fields/form-file";
import { FormInput } from "@/components/shared/fields/form-input";
import { FormSelect } from "@/components/shared/fields/form-select";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { PermissionsEnum } from "@/data/permissions.enum";
import { usersPermissions } from "@/store/permissions-atom";
import { Club } from "@/types/club";
import { Hall } from "@/types/hall";
import { hasRequiredPermissions } from "@/utils/has-required-permissions";
import { HallFormInput, HallFormSchema } from "@/utils/validators/hall.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { ReloadIcon } from "@radix-ui/react-icons";
import { useAtom } from "jotai";
import { useSession } from "next-auth/react";
import { useMemo, useTransition } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

export const HallForm = ({
  record,
  lang,
  onOpenChange,
  clubs,
}: {
  record?: Hall;
  lang: string;
  onOpenChange: (open: boolean) => void;
  clubs: Club[];
}) => {
  const [isSubmitting, startSubmitTransition] = useTransition();
  const { t } = useTranslation(lang, "form");
  const [userPermissions] = useAtom(usersPermissions);
  const { data: session } = useSession();
  const hasOwnersPermissions = hasRequiredPermissions(userPermissions, [
    PermissionsEnum.owners_permissions,
  ]);

  if (!hasOwnersPermissions) {
    clubs = clubs.filter((club) =>
      club.teams?.some((team) =>
        session?.user?.teams?.some((userTeam) => userTeam.id === team.id),
      ),
    );
  }

  const onSubmit = async (data: HallFormInput) => {
    startSubmitTransition(async () => {
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("location", data.location);
      formData.append("clubId", data.clubId);

      if (data.images && data.images.length > 0) {
        for (let i = 0; i < data.images.length; i++) {
          formData.append("images", data.images[i]);
        }
      }

      let res;
      if (record) {
        res = await updateHall(record.id, formData);
      } else {
        res = await createHall(formData);
      }

      if (!res.status) {
        toast.error(res.message);
        return;
      }
      onOpenChange(false);
      toast.success(t("form-success"));
    });
  };

  const defaultValues = useMemo<HallFormInput>(() => {
    return {
      name: "",
      location: "",
      clubId: "",
      images: [],
      ...(record
        ? {
            ...record,
            clubId: record.club?.id || "",
            images: [],
          }
        : {}),
    };
  }, [record]);

  const form = useForm({
    resolver: zodResolver(HallFormSchema),
    defaultValues,
  });

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="grid grid-cols-1 gap-4 md:grid-cols-2"
      >
        <FormInput<HallFormInput>
          fieldName="name"
          label="form-name"
          type="text"
          lang={lang}
          placeholder="form-name-placeholder"
          required
        />
        <FormInput<HallFormInput>
          fieldName="location"
          label="form-location"
          type="text"
          lang={lang}
          placeholder="form-location-placeholder"
          required
        />
        <FormSelect<HallFormInput>
          fieldName="clubId"
          label="form-club"
          lang={lang}
          placeholder="form-club-placeholder"
          options={clubs.map((club) => ({
            value: club.id,
            label: lang === "ar" ? club.arabicName || club.name : club.name,
          }))}
          required
        />
        <div className="col-span-full">
          <FormFile
            fieldName="images"
            label="form-images"
            lang={lang}
            placeholder="form-images-placeholder"
            accept="image/*"
            maxFiles={5}
          />
        </div>
        <div className="flex justify-end gap-2 col-span-full">
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting && <ReloadIcon className="mx-2 animate-spin" />}
            {t("form-submit")}
          </Button>
        </div>
      </form>
    </Form>
  );
};
