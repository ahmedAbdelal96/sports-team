import AuthWrapper from "@/components/shared/auth-wrapper";
import ForgetPasswordForm from "@/modules/auth/forgot-password/forgot-password-form";

type Params = Promise<{ lang: string }>;

export default async function ForgotPassword({ params }: { params: Params }) {
  const { lang } = await params;
  return (
    <AuthWrapper lang={lang}>
      <ForgetPasswordForm lang={lang} />
    </AuthWrapper>
  );
}
