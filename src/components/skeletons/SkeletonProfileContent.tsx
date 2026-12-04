import { SkeletonButton } from "./SkeletonButton";
import { SkeletonCompanyProfile } from "./SkeletonCompanyProfile";
import { SkeletonDescription } from "./SkeletonDescription";
import { SkeletonSkills } from "./SkeletonSkills";
import { SkeletonSocialMedias } from "./SkeletonSocialMedias";
import { SkeletonText } from "./SkeletonText";
import { SkeletonUserProfile } from "./SkeletonUserProfile";

interface SkeletonProfileContentProps {
  isCurrentUser?: boolean;
  isEmbedded?: boolean;
}

export function SkeletonProfileContent({
  isCurrentUser = false,
  isEmbedded = false,
}: SkeletonProfileContentProps) {
  if (isEmbedded) {
    return (
      <div aria-busy="true">
        <SkeletonUserProfile />

        <div className="flex flex-row gap-4 mt-2">
          <SkeletonText customClassName="w-30 h-3 rounded-sm bg-background-200" />
          <SkeletonText customClassName="w-30 h-3 rounded-sm bg-background-200" />
        </div>

        {/* Resume */}
        <div className="w-full h-8 mt-1 rounded-md border border-background-500 bg-background-500 animate-pulse" />

        <SkeletonDescription />

        <hr className="mt-4 mb-8" />

        <SkeletonText customClassName="w-60 h-5 mb-2 rounded-md bg-background-200" />
        <SkeletonSocialMedias />

        <SkeletonText customClassName="w-60 h-5 mb-2 mt-8 rounded-md bg-background-200" />
        <SkeletonSkills />

        <div className="mt-8">
          <SkeletonText customClassName="w-80 h-6 mb-3 rounded-md bg-background-200" />

          <div className="flex flex-col gap-2">
            {Array.from({ length: 3 }).map((_, idx) => (
              <SkeletonCompanyProfile type="link" key={`company-${idx}`} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="grid w-full flex-1 md:min-h-0 md:gap-4 md:grid-cols-[minmax(320px,1fr)_2fr] md:grid-rows-[minmax(0,1fr)]"
      aria-busy="true"
    >
      <div className="min-w-0 mb-4 md:min-h-0 md:p-2 md:rounded-md md:overflow-y-auto">
        <div className="md:flex md:h-full md:min-h-0 md:flex-col">
          <SkeletonUserProfile type={isCurrentUser ? "edit" : undefined} />

          <div className="flex flex-row gap-4 mt-4 mb-2 md:shrink-0">
            <SkeletonText customClassName="w-30 h-3 rounded-sm bg-background-200" />
            <SkeletonText customClassName="w-30 h-3 rounded-sm bg-background-200" />
          </div>

          {/* Resume */}
          <div className="w-full h-8 mt-1 rounded-md border border-background-500 bg-background-500 animate-pulse md:shrink-0" />

          <div className="mt-4 md:min-h-0 md:flex-1 md:overflow-y-auto">
            <SkeletonDescription />
          </div>
        </div>
      </div>

      <div className="min-w-0 mb-4 md:min-h-0 md:border md:border-background-500 md:ml-4 md:p-2 md:rounded-md md:overflow-y-auto">
        <hr className="mt-4 mb-8 border-background-500 md:hidden" />

        <div className="lg:max-w-lg">
          <SkeletonText customClassName="w-60 h-5 mb-2 rounded-md bg-background-200" />
          <SkeletonSocialMedias />

          <SkeletonText customClassName="w-60 h-5 mb-2 mt-8 rounded-md bg-background-200" />
          <SkeletonSkills />

          <div className="mt-8">
            <SkeletonText customClassName="w-80 h-6 mb-3 rounded-md bg-background-200" />

            <div className="flex flex-col gap-2">
              {Array.from({ length: 3 }).map((_, idx) => (
                <SkeletonCompanyProfile type="link" key={`company-${idx}`} />
              ))}
            </div>
          </div>

          {isCurrentUser && (
            <>
              <SkeletonText customClassName="w-60 h-5 mb-4 mt-8 rounded-md bg-background-200" />
              <div className="flex flex-col gap-2">
                <SkeletonButton variant="ghost" />
                <SkeletonButton variant="critical" />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
