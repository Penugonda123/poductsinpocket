import { RegisterForm } from "@/components/auth/AuthForms";
import { PageHeader } from "@/components/shared/PageHeader";

export const metadata = {
  title: "Register",
  description: "Create a products in pocket account with OTP verification."
};

export default function RegisterPage() {
  return (
    <>
      <PageHeader title="Register" eyebrow="Create account" description="Full name, email, phone, password, confirm password, terms, and OTP verification flow." />
      <section className="container-page py-16">
        <RegisterForm />
      </section>
    </>
  );
}
