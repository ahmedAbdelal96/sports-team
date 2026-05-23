import AuthWrapper from "@/components/shared/auth-wrapper";
import ResetPasswordForm from "@/modules/auth/reset-password/reset-password-form";

type Params = Promise<{ lang: string }>;

export default async function ResetPasswordPage({
  params,
}: {
  params: Params;
}) {
  const { lang } = await params;
  return (
    <AuthWrapper
      lang={lang}
      title={"auth-reset-password"}
      className="md:px-14 lg:px-20"
    >
      <ResetPasswordForm lang={lang} />
    </AuthWrapper>
  );
}
