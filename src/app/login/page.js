import { AuthPage } from "@/components/auth-page";

export const metadata = {
  title: "Login",
};

export default function LoginPage() {
  return <AuthPage mode="login" />;
}
