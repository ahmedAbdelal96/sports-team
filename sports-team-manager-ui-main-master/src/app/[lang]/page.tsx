import Landing from "@/modules/landing";

type Params = Promise<{ lang: string }>;

export default async function LandingPage({ params }: { params: Params }) {
  const { lang } = await params;

  return <Landing lang={lang} />;
}
