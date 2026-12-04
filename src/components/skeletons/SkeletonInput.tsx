import { SkeletonText } from "./SkeletonText";

export function SkeletonInput({ variant }: { variant: "input" | "textarea" }) {
  return (
    <div className="flex flex-col gap-1">
      <SkeletonText customClassName="w-40 h-3 rounded-md bg-background-400" />

      {variant === "input" && (
        <SkeletonText customClassName="w-full h-8 rounded-md bg-background-600" />
      )}

      {variant === "textarea" && (
        <SkeletonText customClassName="w-full h-30 rounded-md bg-background-600" />
      )}
    </div>
  );
}
