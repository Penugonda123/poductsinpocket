import { OtpForm } from "@/components/auth/AuthForms";
import { PageHeader } from "@/components/shared/PageHeader";

export const metadata = {
  title: "OTP Verification",
  description: "Verify products in pocket account or password reset OTP."
};

export default function VerifyOtpPage() {
  return (
    <>
      <PageHeader title="OTP Verification" eyebrow="Secure account" description="Verify registration and password reset OTP codes." />
      <section className="container-page py-16">
        <OtpForm />
      </section>
    </>
  );
}
