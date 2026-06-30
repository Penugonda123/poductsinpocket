import { LoginForm } from "@/components/auth/AuthForms";
import { PageHeader } from "@/components/shared/PageHeader";

export const metadata = {
  title: "Login",
  description: "Login to products in pocket with email, username, password, remember me, and social login options."
};

export default function LoginPage() {
  return (
    <>
      <PageHeader title="Login" eyebrow="Authentication" description="Email or username login, password visibility, remember me, forgot password, and social login UI." />
      <section className="container-page py-16">
        <LoginForm />
      </section>
    </>
  );
}
