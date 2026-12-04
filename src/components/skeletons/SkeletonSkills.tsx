import { SkeletonText } from "./SkeletonText";

export function SkeletonSkills() {
  return (
    <div className="flex flex-row flex-wrap gap-2">
      {[20, 25, 22, 30, 29, 21, 23, 24].map((w) => (
        <SkeletonText
          customClassName={`w-${w} h-5 rounded-sm bg-background-700`}
          key={`skill-${w}`}
        />
      ))}
    </div>
  );
}
