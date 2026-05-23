"use client";
import { updateProfile } from "@/actions/profile/update-profile";
import { useTranslation } from "@/app/i18n/client";
import { FormDate } from "@/components/shared/fields/form-date";
import { FormInput } from "@/components/shared/fields/form-input";
import { FormSelect } from "@/components/shared/fields/form-select";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { Separator } from "@/components/ui/separator";
import { Profile } from "@/types/profile";
import {
  ProfileFormInput,
  ProfileFormSchema,
} from "@/utils/validators/profile.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { ReloadIcon } from "@radix-ui/react-icons";
import { useMemo, useTransition } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

export const ProfileForm = ({
  record,
  lang,
  onOpenChange,
}: {
  record?: Profile;
  lang: string;
  onOpenChange: (open: boolean) => void;
}) => {
  const [isSubmitting, startSubmitTransition] = useTransition();
  const { t } = useTranslation(lang, "form");

  const onSubmit = async (data: ProfileFormInput) => {
    startSubmitTransition(async () => {
      const formData = new FormData();

      Object.entries(data).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          if (key.includes("Files") && value) {
            if (Array.isArray(value)) {
              value.forEach((file) => {
                formData.append(key, file);
              });
            } else {
              formData.append(key, value);
            }
          } else if (value instanceof Date) {
            formData.append(key, value.toISOString());
          } else {
            formData.append(key, String(value));
          }
        }
      });

      const res = await updateProfile(record?.id, formData);

      if (!res.status) {
        toast.error(t(res.message));
        return;
      }

      onOpenChange(false);
      toast.success(t("form-success"));
    });
  };

  const defaultValues = useMemo<ProfileFormInput>(() => {
    return {
      passportNumber: "",
      address: "",
      arabicAddress: "",
      civilNumberExpireDate: undefined,
      passportNumberStartDate: undefined,
      passportNumberExpireDate: undefined,
      tall: "",
      weight: "",
      tshirtNumber: "",
      position: "",
      birthLocation: "",
      playerStatus: undefined,
      dateLoanedFromClub: undefined,
      dateLoanedToClub: undefined,
      loanStartDate: undefined,
      loanEndDate: undefined,
      loanedToClub: "",
      loanedFromClub: "",
      clubJoinDate: undefined,
      previousClub: "",
      leftOrRight: "",
      civilNumberFiles: undefined,
      loanContractFiles: undefined,
      birthCertificateFiles: undefined,
      passportFiles: undefined,
      ...(record
        ? {
            ...record,
            playerStatus:
              record.playerStatus &&
              ["AMATEUR", "PROFESSIONAL", "LOAN"].includes(record.playerStatus)
                ? (record.playerStatus as "AMATEUR" | "PROFESSIONAL" | "LOAN")
                : undefined,
            civilNumberExpireDate: record.civilNumberExpireDate
              ? new Date(record.civilNumberExpireDate)
              : undefined,
            passportNumberStartDate: record.passportNumberStartDate
              ? new Date(record.passportNumberStartDate)
              : undefined,
            passportNumberExpireDate: record.passportNumberExpireDate
              ? new Date(record.passportNumberExpireDate)
              : undefined,
            dateLoanedFromClub: record.dateLoanedFromClub
              ? new Date(record.dateLoanedFromClub)
              : undefined,
            dateLoanedToClub: record.dateLoanedToClub
              ? new Date(record.dateLoanedToClub)
              : undefined,
            loanStartDate: record.loanStartDate
              ? new Date(record.loanStartDate)
              : undefined,
            loanEndDate: record.loanEndDate
              ? new Date(record.loanEndDate)
              : undefined,
            clubJoinDate: record.clubJoinDate
              ? new Date(record.clubJoinDate)
              : undefined,
          }
        : {}),
    };
  }, [record]);

  const form = useForm({
    resolver: zodResolver(ProfileFormSchema),
    defaultValues,
  });

  const leftRightOptions = [
    { value: "LEFT", label: t("form-left") },
    { value: "RIGHT", label: t("form-right") },
  ];

  const playerStatusOptions = [
    { value: "AMATEUR", label: t("form-amateur") },
    { value: "PROFESSIONAL", label: t("form-professional") },
    { value: "LOAN", label: t("form-loan") },
  ];

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="grid grid-cols-1 gap-6 md:grid-cols-2"
      >
        {/* Passport Information */}
        <div className="col-span-full">
          <h3 className="text-lg font-medium mb-4">
            {t("form-passport-section")}
          </h3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FormInput<ProfileFormInput>
              fieldName="passportNumber"
              label="form-passport-number"
              type="text"
              lang={lang}
              placeholder="form-passport-number-placeholder"
            />
            <FormDate<ProfileFormInput>
              fieldName="passportNumberStartDate"
              label="form-passport-start-date"
              lang={lang}
            />
            <FormDate<ProfileFormInput>
              fieldName="passportNumberExpireDate"
              label="form-passport-expire-date"
              lang={lang}
            />
            <FormDate<ProfileFormInput>
              fieldName="civilNumberExpireDate"
              label="form-civil-expire-date"
              lang={lang}
            />
          </div>
        </div>

        <Separator className="col-span-full my-2" />

        {/* Address Information */}
        <div className="col-span-full">
          <h3 className="text-lg font-medium mb-4">
            {t("form-address-section")}
          </h3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FormInput<ProfileFormInput>
              fieldName="address"
              label="form-address"
              type="text"
              lang={lang}
              placeholder="form-address-placeholder"
            />
            <FormInput<ProfileFormInput>
              fieldName="arabicAddress"
              label="form-arabic-address"
              type="text"
              lang={lang}
              placeholder="form-arabic-address-placeholder"
            />
            <FormInput<ProfileFormInput>
              fieldName="birthLocation"
              label="form-birth-location"
              type="text"
              lang={lang}
              placeholder="form-birth-location-placeholder"
            />
          </div>
        </div>

        <Separator className="col-span-full my-2" />

        {/* Physical Information */}
        <div className="col-span-full">
          <h3 className="text-lg font-medium mb-4">
            {t("form-physical-section")}
          </h3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FormInput<ProfileFormInput>
              fieldName="tall"
              label="form-tall"
              type="text"
              lang={lang}
              placeholder="form-tall-placeholder"
            />
            <FormInput<ProfileFormInput>
              fieldName="weight"
              label="form-weight"
              type="text"
              lang={lang}
              placeholder="form-weight-placeholder"
            />
            <FormSelect<ProfileFormInput>
              fieldName="leftOrRight"
              label="form-left-right"
              lang={lang}
              placeholder="form-left-right-placeholder"
              options={leftRightOptions}
            />
          </div>
        </div>

        <Separator className="col-span-full my-2" />

        {/* Sports Information */}
        <div className="col-span-full">
          <h3 className="text-lg font-medium mb-4">
            {t("form-sports-section")}
          </h3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FormInput<ProfileFormInput>
              fieldName="tshirtNumber"
              label="form-tshirt-number"
              type="text"
              lang={lang}
              placeholder="form-tshirt-number-placeholder"
            />
            <FormInput<ProfileFormInput>
              fieldName="position"
              label="form-position"
              lang={lang}
              placeholder="form-position-placeholder"
              type="text"
            />
            <FormSelect<ProfileFormInput>
              fieldName="playerStatus"
              label="form-player-status"
              lang={lang}
              placeholder="form-player-status-placeholder"
              options={playerStatusOptions}
            />
            <FormDate<ProfileFormInput>
              fieldName="clubJoinDate"
              label="form-club-join-date"
              lang={lang}
            />
            <FormInput<ProfileFormInput>
              fieldName="previousClub"
              label="form-previous-club"
              type="text"
              lang={lang}
              placeholder="form-previous-club-placeholder"
            />
          </div>
        </div>

        <Separator className="col-span-full my-2" />

        {/* Loan Information */}
        <div className="col-span-full">
          <h3 className="text-lg font-medium mb-4">{t("form-loan-section")}</h3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FormInput<ProfileFormInput>
              fieldName="loanedFromClub"
              label="form-loaned-from-club"
              type="text"
              lang={lang}
              placeholder="form-loaned-from-club-placeholder"
            />
            <FormInput<ProfileFormInput>
              fieldName="loanedToClub"
              label="form-loaned-to-club"
              type="text"
              lang={lang}
              placeholder="form-loaned-to-club-placeholder"
            />
            <FormDate<ProfileFormInput>
              fieldName="dateLoanedFromClub"
              label="form-date-loaned-from-club"
              lang={lang}
            />
            <FormDate<ProfileFormInput>
              fieldName="dateLoanedToClub"
              label="form-date-loaned-to-club"
              lang={lang}
            />
            <FormDate<ProfileFormInput>
              fieldName="loanStartDate"
              label="form-loan-start-date"
              lang={lang}
            />
            <FormDate<ProfileFormInput>
              fieldName="loanEndDate"
              label="form-loan-end-date"
              lang={lang}
            />
          </div>
        </div>

        <div className="flex justify-end gap-2 col-span-full mt-4">
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting && <ReloadIcon className="mx-2 animate-spin" />}
            {t("form-submit")}
          </Button>
        </div>
      </form>
    </Form>
  );
};
