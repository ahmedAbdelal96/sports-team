import AuthWrapper from "@/components/shared/auth-wrapper";
import SignInForm from "@/modules/auth/login/login-form";

type Params = Promise<{ lang: string }>;

export default async function LoginPage({ params }: { params: Params }) {
  const { lang } = await params;

  return (
    <AuthWrapper
      lang={lang}
      isSocialLoginActive={false}
      title={"Start Your Journey"}
    >
      <SignInForm lang={lang} />
    </AuthWrapper>
  );
}
