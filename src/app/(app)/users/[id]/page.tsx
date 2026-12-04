import { BackButton } from "@/components/common/BackButton";
import { Metadata } from "next";
import { getUserByIdAction } from "@/lib/modules/user";
import { notFound } from "next/navigation";
import { ProfileHeaderSection } from "@/components/user/sections/ProfileHeaderSection";
import { ProfileMembershipsSection } from "@/components/user/sections/ProfileMembershipsSection";
import { ProfileSkillsSection } from "@/components/user/sections/ProfileSkillsSection";
import { ProfileSocialMediasSection } from "@/components/user/sections/ProfileSocialMediasSection";
import { Suspense } from "react";
import { SkeletonProfileContent } from "@/components/skeletons";
import { Params } from "@/utils/types";

export default function ProfilePage(props: PageProps<"/users/[id]">) {
  return (
    <main className="min-w-0 flex flex-col w-full pb-4 md:h-dvh lg:max-w-6xl lg:mx-auto">
      <div className="mt-4 mb-8">
        <BackButton />
      </div>

      <Suspense fallback={<SkeletonProfileContent />}>
        <ProfileContent params={props.params} />
      </Suspense>
    </main>
  );
}

async function ProfileContent({ params }: { params: Params }) {
  const userId = (await params).id;
  const userResult = await getUserByIdAction(userId);

  if (!userResult.success) {
    if (userResult.status === 404) notFound();
    else
      throw new Error(
        `Failed to load user content page for user ID: ${userId}`,
      );
  }

  const user = userResult.data;
  return (
    <div className="grid w-full flex-1 md:min-h-0 md:gap-4 md:grid-cols-[minmax(320px,1fr)_2fr] md:grid-rows-[minmax(0,1fr)]">
      <div className="min-w-0 mb-4 md:min-h-0 md:p-2 md:rounded-md md:overflow-y-auto">
        <ProfileHeaderSection user={user} />
      </div>

      <div className="min-w-0 mb-4 md:min-h-0 md:border md:border-background-500 md:ml-4 md:p-2 md:rounded-md md:overflow-y-auto">
        <hr className="mt-4 mb-8 md:hidden" />

        <div className="lg:max-w-lg">
          <div className="space-y-8">
            <ProfileSocialMediasSection user={user} />
            <ProfileSkillsSection skills={user.skills} />
            <ProfileMembershipsSection
              companies={user.companies}
              userId={user.id}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export const metadata: Metadata = {
  title: "Perfil do usuário | TypeHire",
  description:
    "Veja as informações públicas do usuário, como nome, email, habilidades e mais.",
};
