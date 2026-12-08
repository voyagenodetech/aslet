import { currentUser } from "@clerk/nextjs/server";
import { CheckCircle2 } from "lucide-react";
import { EditProfileButton } from "@/components/dashboard/edit-profile-button";

function Row({
  label,
  action,
  children,
}: {
  label: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-6 py-5">
      <div>
        <p className="text-base text-[#5c5e62]">{label}</p>
        <div className="mt-2 text-base font-bold">{children}</div>
      </div>
      {action}
    </div>
  );
}

export default async function SettingsPage() {
  const user = await currentUser();
  if (!user) return null; // proxy.ts already redirects signed-out users

  const name =
    [user.firstName, user.lastName].filter(Boolean).join(" ") || "Not set";
  const email = user.primaryEmailAddress;
  const phone = user.primaryPhoneNumber;
  const verified = email?.verification?.status === "verified";

  return (
    <div className="max-w-[720px]">
      <h1 className="text-[clamp(32px,3.4vw,44px)] leading-tight font-medium">
        Personal Information
      </h1>
      <p className="mt-3 text-lg text-[#5c5e62]">
        Manage your basic information and contact methods
      </p>

      <h2 className="mt-12 text-[26px] font-medium">Basic Information</h2>
      <Row label="Name" action={<EditProfileButton />}>
        {name}
      </Row>

      <h2 className="mt-12 text-[26px] font-medium">Contact Information</h2>
      <Row label="Primary Email" action={<EditProfileButton />}>
        <span className="flex flex-wrap items-center gap-3">
          {email?.emailAddress ?? "No email added"}
          {verified && (
            <span className="inline-flex items-center gap-2 rounded bg-[#f4f4f4] px-3 py-2 text-base font-medium">
              <CheckCircle2 size={18} className="text-[#16a34a]" />
              Verified
            </span>
          )}
        </span>
      </Row>
      <Row
        label="Primary Phone Number"
        action={<EditProfileButton label={phone ? "Edit" : "Add"} />}
      >
        {phone?.phoneNumber ?? "No phone number added"}
      </Row>
    </div>
  );
}
