import { loginAction } from "@/app/actions/auth";
import { AuthForm } from "@/components/AuthForm";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ registered?: string }>;
}) {
  const params = await searchParams;
  const registered = params.registered === "1";

  return <AuthForm mode="login" action={loginAction} registered={registered} />;
}
