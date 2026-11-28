import UserProfilePage from "@/features/profile/components/UserProfilePage";
import { createPageMetadata } from "@/lib/pageMetadata";

export const metadata = createPageMetadata({
  title: "My Profile",
  description: "View and update your WedPlan profile details and photo.",
  path: "/profile",
  noIndex: true,
});

export default function ProfilePage() {
  return <UserProfilePage />;
}
