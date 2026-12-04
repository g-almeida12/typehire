import { SkeletonCompanyProfile } from "./SkeletonCompanyProfile";
import { SkeletonText } from "./SkeletonText";

export function SkeletonApplicationCard() {
  return (
    <div className="rounded-lg bg-background-900 p-2">
      <SkeletonText customClassName="w-25 h-7 mb-2 rounded-md bg-background-200" />
      <SkeletonCompanyProfile />

      <SkeletonText customClassName="w-50 h-5 mb-2 mt-4 rounded-md bg-background-200" />

      {/* Job tags */}
      <div className="flex flex-row gap-2 mt-2">
        <SkeletonText customClassName="w-25 h-7 rounded-md bg-background-700" />
        <SkeletonText customClassName="w-25 h-7 rounded-md bg-background-700" />
      </div>

      {/* Job salary and creation date */}
      <div className="flex flex-row justify-between items-baseline mt-6">
        <SkeletonText customClassName="h-7 w-30 rounded-md bg-background-200" />
        <SkeletonText customClassName="h-2 w-15 rounded-md bg-background-500" />
      </div>
    </div>
  );
}
