"use client";
import { createUser } from "@/actions/user/create-user";
import { updateUser } from "@/actions/user/update-user";
import { useTranslation } from "@/app/i18n/client";
import { FormAvatar } from "@/components/shared/fields/form-avatar";
import { FormCombobox } from "@/components/shared/fields/form-combo-box";
import { FormDate } from "@/components/shared/fields/form-date";
import { FormInput } from "@/components/shared/fields/form-input";
import { FormMultiSelect } from "@/components/shared/fields/form-multi-select";
import { FormPhone } from "@/components/shared/fields/form-phone";
import { FormSelect } from "@/components/shared/fields/form-select";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { genderOptions } from "@/config/constants";
import { countries } from "@/data/countries";
import { PermissionsEnum } from "@/data/permissions.enum";
import { Role } from "@/types/role";
import { Team } from "@/types/team";
import { User } from "@/types/user";
import { UserFormInput, UserFormSchema } from "@/utils/validators/user.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { ReloadIcon } from "@radix-ui/react-icons";
import { useMemo, useTransition } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

export const UserForm = ({
  record,
  lang,
  roles,
  teams,
  onOpenChange,
}: {
  record?: User;
  lang: string;
  // TODO Show the Types Of Roles
  roles: Role[];
  teams: Team[];
  onOpenChange: (open: boolean) => void;
}) => {
  const [isSubmitting, startSubmitTransition] = useTransition();
  const { t } = useTranslation(lang, "form");

  const onSubmit = async (data: UserFormInput) => {
    startSubmitTransition(async () => {
      if (data.roleId && !isCreatingSuperAdmin) {
        console.log("data.teamsIds", data.teamsIds);
        if (data.teamsIds.length === 0) {
          form.setError("teamsIds", {
            message: t("form-teams-required"),
          });
          return;
        }
      }
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("arabicName", data.arabicName);
      formData.append("civilNumber", data.civilNumber);
      formData.append("nationality", data.nationality);
      formData.append("email", data.email);
      formData.append("roleId", data.roleId);
      formData.append("phone", data.phone);
      formData.append("gender", data.gender);
      formData.append(
        "birthDate",
        data.birthDate instanceof Date ? data.birthDate.toISOString() : ""
      );
      if (data.teamsIds && data.teamsIds.length > 0) {
        formData.append("teamsIds", JSON.stringify(data.teamsIds));
      }
      if (data.avatar) {
        formData.append("avatar", data.avatar);
      }
      if (isCreatingSuperAdmin && data.teamsIds.length > 0) {
        formData.delete("teamsIds");
      }
      let res;
      if (record) {
        res = await updateUser(record.id, formData);
      } else {
        res = await createUser(formData);
      }

      if (!res.status) {
        toast.error(res.message);
        return;
      }
      onOpenChange(false);
      toast.success(t("form-success"));
    });
  };

  const defaultValues = useMemo<UserFormInput>(() => {
    return {
      name: "",
      arabicName: "",
      civilNumber: "",
      nationality: "",
      roleId: "",
      email: "",
      gender: "",
      birthDate: undefined,
      teamsIds: [],
      ...(record
        ? {
            ...record,
            avatar: record.avatar || null,
            teamsIds: record.teams.map((team: Team) => team.id),
            birthDate: record.birthDate
              ? new Date(record.birthDate)
              : undefined,
            roleId: record.role.id,
          }
        : {}),
    };
  }, [record]);

  const form = useForm({
    resolver: zodResolver(UserFormSchema),
    defaultValues,
  });

  const roleWatcher = form.watch("roleId");

  // Find the super admin role
  const superAdminRoleId = roles.find((role) =>
    role.permissions.some(
      (permission) => permission.code === PermissionsEnum.owners_permissions
    )
  )?.id;

  // Check if the currently selected role is the super admin
  const isCreatingSuperAdmin = roleWatcher === superAdminRoleId;

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="grid grid-cols-1 gap-4 md:grid-cols-2"
      >
        <div className="col-span-full">
          <FormAvatar
            fieldName="avatar"
            lang={lang}
            label={""}
            defaultImage={record?.avatar}
          />
        </div>
        <FormInput<UserFormInput>
          fieldName="name"
          label="form-englishName"
          type="text"
          lang={lang}
          placeholder="form-englishName-placeholder"
          required
        />
        <FormInput<UserFormInput>
          fieldName="arabicName"
          label="form-arabicName"
          type="text"
          lang={lang}
          placeholder="form-arabicName-placeholder"
          required
        />
        <FormInput<UserFormInput>
          fieldName="email"
          label="form-email"
          type="text"
          lang={lang}
          placeholder="form-email-placeholder"
          required
        />
        <FormInput<UserFormInput>
          fieldName="civilNumber"
          label="form-civilNumber"
          type="text"
          lang={lang}
          placeholder="form-civilNumber-placeholder"
          required
        />{" "}
        <FormSelect<UserFormInput>
          fieldName="gender"
          label="form-gender"
          placeholder="form-gender-placeholder"
          lang={lang}
          options={genderOptions}
          required
        />
        <FormCombobox<UserFormInput>
          fieldName="nationality"
          label="form-nationality"
          placeholder="form-nationality-placeholder"
          lang={lang}
          options={countries}
          required
        />
        <FormDate<UserFormInput>
          fieldName="birthDate"
          label="form-birthDate"
          lang={lang}
          fromYear={new Date(1950, 0, 1)}
          toYear={new Date()}
        />
        <FormCombobox<UserFormInput>
          fieldName="roleId"
          label="form-role"
          placeholder="form-role-placeholder"
          lang={lang}
          options={(roles ?? []).map((role: any) => ({
            label: lang === "ar" ? role.arabicName || role.name : role.name,
            value: role.id,
          }))}
          required
        />
        <FormPhone<UserFormInput>
          fieldName="phone"
          label="form-phone"
          placeholder="form-phone-placeholder"
          lang={lang}
        />
        {!isCreatingSuperAdmin && roleWatcher && (
          <FormMultiSelect<UserFormInput>
            fieldName="teamsIds"
            label="form-teams"
            placeholder="form-teams-placeholder"
            lang={lang}
            options={(teams ?? []).map((team: any) => ({
              label: lang === "ar" ? team.arabicName || team.name : team.name,
              value: team.id,
              sublabel: {
                text:
                  lang === "ar"
                    ? team.club.arabicName || team.club.name
                    : team.club.name,
                icon: team?.club?.logo ?? null,
              },
            }))}
            required
          />
        )}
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
