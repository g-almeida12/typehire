import { SkeletonCompanyProfile } from "./SkeletonCompanyProfile";
import { SkeletonJobCard } from "./SkeletonJobCard";
import { SkeletonText } from "./SkeletonText";
import { SkeletonUserProfile } from "./SkeletonUserProfile";

export function SkeletonCompanyContent() {
  return (
    <section
      className="md:flex md:min-h-0 md:flex-1 md:flex-col md:max-w-6xl"
      aria-busy="true"
    >
      <div className="h-6 flex flex-row items-center justify-between mt-4 mb-8">
        <div className="size-6 rounded-md bg-background-500 animate-pulse" />
        <div className="size-6 rounded-md bg-background-500 animate-pulse" />
      </div>

      <div className="grid w-full md:min-h-0 md:flex-1 md:gap-4 md:grid-cols-[minmax(320px,1fr)_2fr] md:grid-rows-[minmax(0,1fr)]">
        <div className="min-w-0 mb-4 md:min-h-0 md:p-2 md:rounded-md md:overflow-y-auto">
          <div className="md:flex md:h-full md:min-h-0 md:flex-col">
            <SkeletonText
              height="5"
              width="24"
              customClassName="h-5 w-24 mb-2 bg-background-500 md:shrink-0"
            />
            <div className="md:shrink-0">
              <SkeletonCompanyProfile />
            </div>

            <SkeletonText
              height="6"
              width="40"
              customClassName="mt-8 mb-4 bg-background-200 md:shrink-0"
            />
            <hr className="hidden mt-4 border-background-700 md:block" />

            <div className="mt-4 md:min-h-0 md:flex-1 md:pr-2 md:overflow-y-auto">
              <div className="flex flex-col gap-1 mb-2">
                {[100, 80, 95, 70, 93, 73].map((w) => (
                  <SkeletonText
                    height="5"
                    width={`${w}%`}
                    customClassName="bg-background-600"
                    key={`text-${w}`}
                  />
                ))}
              </div>
              <div className="flex flex-col gap-1 mb-2">
                {[90, 75, 96, 65].map((w) => (
                  <SkeletonText
                    height="5"
                    width={`${w}%`}
                    customClassName="bg-background-600"
                    key={`text-${w}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="min-w-0 mb-4 md:min-h-0 md:ml-4 md:border md:border-background-500 md:p-2 md:rounded-md md:overflow-y-auto">
          <div className="lg:max-w-lg">
            <div className="space-y-8">
              {/* Jobs */}
              <section>
                <SkeletonText
                  height="6"
                  width="60"
                  customClassName="mb-4 rounded-md bg-background-200"
                />

                <ul className="flex flex-col gap-2">
                  {Array.from({ length: 3 }).map((_, idx) => (
                    <li key={`job-${idx}`}>
                      <SkeletonJobCard />
                    </li>
                  ))}
                </ul>

                <div className="flex flex-col gap-2 items-center mt-4">
                  <div className="h-10 w-40 rounded-md bg-background-500 animate-pulse" />
                  <SkeletonText
                    height="4"
                    width="32"
                    customClassName="bg-background-400"
                  />
                </div>
              </section>

              {/* Memberships */}
              <section>
                <SkeletonText
                  height="6"
                  width="40"
                  customClassName="mb-2 rounded-md bg-background-200"
                />

                <SkeletonText
                  height="5"
                  width="30"
                  customClassName="mb-2 bg-background-600"
                />
                <SkeletonUserProfile type="link" />

                <SkeletonText
                  height="5"
                  width="30"
                  customClassName="mb-2 mt-4 bg-background-600"
                />
                <ul className="flex flex-col gap-4">
                  {Array.from({ length: 3 }).map((_, idx) => (
                    <li key={`user-${idx}`}>
                      <SkeletonUserProfile type="link" />
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
