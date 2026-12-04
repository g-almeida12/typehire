import { SkeletonCompanyProfile } from "./SkeletonCompanyProfile";
import { SkeletonText } from "./SkeletonText";

export function SkeletonJobCard() {
  return (
    <div className="rounded-lg bg-background-900 p-2">
      {/* Company profile */}
      <SkeletonCompanyProfile />

      <SkeletonText customClassName="w-50 h-5 mb-2 mt-4 rounded-md bg-background-200" />

      {/* Job tags */}
      <div className="flex flex-row gap-2 mt-2">
        <span className="w-25 h-7 rounded-md bg-background-700 animate-pulse"></span>
        <span className="w-25 h-7 rounded-md bg-background-700 animate-pulse"></span>
      </div>

      {/* Job salary and creation date */}
      <div className="flex flex-row justify-between items-baseline mt-6">
        <span className="h-7 w-30 rounded-md bg-background-200 animate-pulse"></span>
        <span className="h-3 w-15 rounded-sm bg-background-400 animate-pulse"></span>
      </div>
    </div>
  );
}
