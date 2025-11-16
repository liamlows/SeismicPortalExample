import UpdatePasswordCard from "@/components/modules/update-password-card";
import UpdateUserEmailCard from "@/components/modules/update-user-email-card";
import UpdateUserInfoCard from "@/components/modules/update-user-info-card";

export default function AccountPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 gap-4">
      <h1 className="text-2xl">Update User Information</h1>

      <div className="grid grid-cols-2 gap-2">
        <div className="grid grid-cols-1 gap-2">
          <UpdateUserInfoCard />
          <UpdateUserEmailCard />
        </div>
        <UpdatePasswordCard />
      </div>
    </div>
  );
}
