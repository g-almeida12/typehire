import { Navbar } from "@/components/ui/Navbar";
import { getCompanyByIdAction } from "@/lib/modules/company";
import { getCurrentUserId } from "@/lib/data/user";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { truncateText } from "@/utils/string";
import { CompanyActions } from "@/components/company/CompanyActions";
import { Params } from "@/utils/types";
import { CompanyHeaderSection } from "@/components/company/sections/CompanyHeaderSection";
import { CompanyJobsSection } from "@/components/company/sections/CompanyJobsSection";
import { CompanyMembersSection } from "@/components/company/sections/CompanyMembersSection";
import { Suspense } from "react";
import { SkeletonCompanyContent } from "@/components/skeletons";

export default function CompanyPage(props: PageProps<"/companies/[id]">) {
  return (
    <div className="w-full flex min-h-0 flex-col md:h-dvh md:max-w-6xl md:mx-auto">
      <Navbar />
      <main className="mx-auto w-full max-w-lg pb-4 md:flex md:min-h-0 md:max-w-none md:flex-1 md:flex-col">
        <Suspense fallback={<SkeletonCompanyContent />}>
          <CompanyContent params={props.params} />
        </Suspense>
      </main>
    </div>
  );
}

async function CompanyContent({ params }: { params: Params }) {
  const companyId = (await params).id;
  const [userId, companyResponse] = await Promise.all([
    getCurrentUserId(),
    getCompanyByIdAction(companyId),
  ]);

  if (!companyResponse.success) {
    if (companyResponse.status === 404) notFound();
    else
      throw new Error(
        `Failed to load company actions for company ID: ${companyId}`,
      );
  }

  const company = companyResponse.data;
  const USER_ROLE =
    company.createdBy === userId!
      ? "CREATOR"
      : company.members.map((m) => m.id).includes(userId!)
        ? "MEMBER"
        : "USER";

  return (
    <section className="md:flex md:min-h-0 md:flex-1 md:flex-col">
      <CompanyActions company={companyResponse.data} userId={userId!} />

      <div className="grid w-full md:min-h-0 md:flex-1 md:gap-4 md:grid-cols-[minmax(320px,1fr)_2fr] md:grid-rows-[minmax(0,1fr)]">
        <div className="min-w-0 mb-4 md:min-h-0 md:p-2 md:rounded-md md:overflow-y-auto">
          <CompanyHeaderSection userRole={USER_ROLE} company={company} />
        </div>

        <div className="min-w-0 mb-4 md:min-h-0 md:ml-4 md:border md:border-background-500 md:p-2 md:rounded-md md:overflow-y-auto">
          <div className="lg:max-w-lg">
            <div className="space-y-8">
              <CompanyJobsSection userRole={USER_ROLE} company={company} />
              <CompanyMembersSection
                userRole={USER_ROLE}
                company={company}
                currentUserId={userId!}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export async function generateMetadata(
  props: PageProps<"/companies/[id]">,
): Promise<Metadata> {
  const companyId = (await props.params).id;
  const companyResponse = await getCompanyByIdAction(companyId);

  if (!companyResponse.success) {
    if (companyResponse.status === 404) notFound();
    else
      throw new Error(
        `Failed to generate metadata for company ID: ${companyId}`,
      );
  }

  const company = companyResponse.data;
  const description = truncateText(company.bio);

  return {
    title: `${truncateText(company.name, 35)} | Vagas e Perfil no TypeHire`,
    description,
  };
}
