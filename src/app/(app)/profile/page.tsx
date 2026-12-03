import { BackButton } from "@/components/common/BackButton";
import { getCurrentUserData } from "@/lib/data/user";
import { Metadata } from "next";
import { ProfileHeaderSection } from "@/components/user/sections/ProfileHeaderSection";
import { ProfileSocialMediasSection } from "@/components/user/sections/ProfileSocialMediasSection";
import { ProfileSkillsSection } from "@/components/user/sections/ProfileSkillsSection";
import { ProfileMembershipsSection } from "@/components/user/sections/ProfileMembershipsSection";
import { SkeletonProfileContent } from "@/components/skeletons";
import { Suspense } from "react";
import { AuthActionsWrapper } from "@/components/(auth)/AuthActionsWrapper";

export default function ProfilePage() {
  return (
    <main className="min-w-0 flex flex-col w-full pb-4 md:h-dvh lg:max-w-6xl lg:mx-auto">
      <div className="size-6 mt-4 mb-8">
        <BackButton />
      </div>

      <Suspense fallback={<SkeletonProfileContent isCurrentUser />}>
        <ProfileContent />
      </Suspense>
    </main>
  );
}

async function ProfileContent() {
  const user = (await getCurrentUserData())!;

  return (
    <div className="grid w-full flex-1 md:min-h-0 md:gap-4 md:grid-cols-[minmax(320,1fr)_2fr] md:grid-rows-[minmax(0,1fr)]">
      <div className="min-w-0 mb-4 md:min-h-0 md:ml-4 md:p-2 md:rounded-md md:overflow-y-auto">
        <ProfileHeaderSection user={user} userProfileType="edit" />
      </div>

      <div className="min-w-0 mb-4 md:min-h-0 md:border md:border-background-500 md:ml-4 md:p-2 md:rounded-md md:overflow-y-auto">
        <hr className="mt-4 mb-8 md:hidden" />

        <div className="lg:max-w-lg">
          <div className="flex flex-col gap-8">
            <ProfileSocialMediasSection user={user} />
            <ProfileSkillsSection skills={user.skills} isOwner={true} />
            <ProfileMembershipsSection
              companies={user.companies}
              userId={user.id}
              isOwner={true}
            />
          </div>

          {/* Session */}
          <section className="mt-8">
            <h2 className="mb-2 text-xl font-medium">
              Gerenciamento da sessão
            </h2>
            <AuthActionsWrapper />
          </section>
        </div>
      </div>
    </div>
  );
}

export const metadata: Metadata = {
  title: "Perfil do usuário | TypeHire",
  description:
    "Veja suas informações pessoais como nome, email e descrição que serão vistas pelos recrutadores.",
};
