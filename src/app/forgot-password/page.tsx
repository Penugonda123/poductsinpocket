import { ForgotPasswordForm } from "@/components/auth/AuthForms";
import { PageHeader } from "@/components/shared/PageHeader";

export const metadata = {
  title: "Forgot Password",
  description: "Reset your products in pocket password with email OTP."
};

export default function ForgotPasswordPage() {
  return (
    <>
      <PageHeader title="Forgot Password" eyebrow="Password reset" description="Send an OTP to reset your password securely." />
      <section className="container-page py-16">
        <ForgotPasswordForm />
      </section>
    </>
  );
}
