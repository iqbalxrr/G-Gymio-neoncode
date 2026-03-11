import { AuthPage } from "@/components/auth-page";

export const metadata = {
  title: "Create Account",
};

export default function RegisterPage() {
  return <AuthPage mode="register" />;
}
