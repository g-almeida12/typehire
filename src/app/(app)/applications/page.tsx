import { Navbar } from "@/components/ui/Navbar";
import { BackButton } from "@/components/common/BackButton";
import {
  ApplicationURLFilterSchema,
  getApplicationsAction,
} from "@/lib/modules/application";
import { ApplicationListView } from "@/components/application/ApplicationListView";
import { ApplicationFilterDropdown } from "@/components/application/ApplicationFilterDropdown";
import { Metadata } from "next";
import { Suspense } from "react";
import { SkeletonApplicationCard } from "@/components/skeletons";
import { JobDetailsSection } from "@/components/job/JobDetailsSection";

export default async function ApplicationsPage(
  props: PageProps<"/applications">,
) {
  return (
    <div className="flex min-h-0 flex-col md:h-dvh lg:max-w-6xl lg:mx-auto">
      <Navbar />
      <main className="flex min-h-0 flex-1 flex-col pb-4">
        <div className="mt-4 mb-8">
          <BackButton />
        </div>

        <section className="grid max-w-sm md:max-w-none md:grid-cols-[minmax(320px,1fr)_2fr] md:gap-4">
          <div className="md:pr-2">
            <h1 className="mb-4 text-xl font-medium">Suas candidaturas</h1>
            <ApplicationFilterDropdown />
          </div>
          <div></div>
        </section>

        <hr className="mt-3 mb-6 border-background-500" />

        <div className="grid min-h-dvh flex-1 md:gap-4 md:grid-cols-[minmax(320px,1fr)_2fr] md:grid-rows-[minmax(0,1fr)]">
          <section className="min-w-0 pb-4 md:pr-2 md:overflow-y-auto">
            <Suspense fallback={<ApplicationListFallback />}>
              <ApplicationListContent props={props} />
            </Suspense>
          </section>

          <div className="relative min-w-0 pb-4 md:overflow-y-auto">
            <JobDetailsSection searchParams={props.searchParams} />
          </div>
        </div>
      </main>
    </div>
  );
}

async function ApplicationListContent({
  props,
}: {
  props: PageProps<"/applications">;
}) {
  await new Promise((rsl) => setTimeout(rsl, 1000000));
  const searchParams = await props.searchParams;
  const { jobId, ...filter } = ApplicationURLFilterSchema.parse(searchParams);
  const appResponse = await getApplicationsAction(filter, {
    page: 1,
    size: 10,
  });

  if (!appResponse.success) {
    return (
      <div className="flex flex-col items-center justify-center px-4 text-center">
        <p className="text-background-300 text-lg/[22px]">
          Não foi possível carregar suas candidaturas no momento.
        </p>
        <p className="text-sm text-background-400 mt-2">
          Tente recarregar a página mais tarde.
        </p>
      </div>
    );
  }

  return (
    <div>
      {appResponse.data.pagination.total > 0 && (
        <p className="mb-3 text-background-300">
          {appResponse.data.pagination.total}{" "}
          {appResponse.data.pagination.total === 1
            ? "candidatura encontrada"
            : "candidaturas encontradas"}
          .
        </p>
      )}

      <ApplicationListView filter={filter} cardType="APPLICATION" />
    </div>
  );
}

function ApplicationListFallback() {
  return (
    <div className="flex flex-col gap-2" aria-busy="true">
      {Array.from({ length: 3 }).map((_, idx) => (
        <SkeletonApplicationCard key={`job-${idx}`} />
      ))}
    </div>
  );
}

export const metadata: Metadata = {
  title: "Suas aplicações | Typehire",
  description:
    "Visualize todas as suas candidaturas organizando por filtro para melhores resultados.",
};
