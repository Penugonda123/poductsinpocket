import { ProfileManager } from "@/components/auth/ProfileManager";
import { PageHeader } from "@/components/shared/PageHeader";

export const metadata = {
  title: "User Profile",
  description: "Edit profile, change password, upload profile picture, and manage addresses."
};

export default function ProfilePage() {
  return (
    <>
      <PageHeader title="User Profile" eyebrow="Account details" description="Edit profile, change password, upload profile picture, and manage address." />
      <ProfileManager />
    </>
  );
}
