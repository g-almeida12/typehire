import { UserPublicResponsePayload } from "@/lib/modules/user";
import { PhoneIcon, PinIcon } from "@/components/icons";
import { UserProfile } from "../UserProfile";
import { UserResume } from "../UserResume";
import { ExpandableText } from "@/components/common/ExpandableText";

interface ProfileHeaderSectionProps {
  user: UserPublicResponsePayload;
  userProfileType?: "readonly" | "edit" | "link" | "list";
}

export function ProfileHeaderSection({
  user,
  userProfileType = "readonly",
}: ProfileHeaderSectionProps) {
  return (
    <section className="relative min-w-0 md:flex md:h-full md:min-h-0 md:flex-col">
      <UserProfile user={user} type={userProfileType} />

      {/* Main user info */}
      <div className="w-full flex flex-row items-center gap-4 mt-4 mb-2 md:shrink-0">
        <p className="flex flex-row gap-2 items-center text-sm text-background-300">
          <PhoneIcon size={18} aria-hidden="true" />
          {user.phoneNumber ? user.phoneNumber : "Não informado"}
        </p>
        <p className="flex flex-row gap-2 items-center text-sm text-background-300">
          <PinIcon size={18} aria-hidden="true" />
          {user.location ? user.location : "Não informado"}
        </p>
      </div>

      {/* Resume */}
      <div className="md:shrink-0">
        <UserResume name={user.name} resumeUrl={user.resumeUrl} />
      </div>

      <hr className="hidden mt-4 border-background-700 md:block" />

      {/* Bio */}
      <div className="mt-4 md:pr-2 md:min-h-0 md:flex-1 md:overflow-y-auto md:mask-[linear-gradient(to_bottom,transparent,black_10px)]">
        <ExpandableText>{user.bio ?? ""}</ExpandableText>
      </div>
    </section>
  );
}
