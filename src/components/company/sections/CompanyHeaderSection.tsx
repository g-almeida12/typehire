import { InfoTag } from "@/components/common/InfoTag";
import { CompanyProfile } from "../CompanyProfile";
import { CompanyResponsePayload } from "@/lib/modules/company";
import { ExpandableText } from "@/components/common/ExpandableText";

interface CompanyHeaderSectionProps {
  userRole: "USER" | "CREATOR" | "MEMBER";
  company: CompanyResponsePayload;
}

export function CompanyHeaderSection({
  userRole,
  company,
}: CompanyHeaderSectionProps) {
  return (
    <section className="relative min-w-0 md:flex md:h-full md:min-h-0 md:flex-col">
      <div className="md:shrink-0">
        {userRole !== "USER" && (
          <InfoTag
            label={userRole === "CREATOR" ? "Sua empresa" : "Você é membro"}
          />
        )}
        <CompanyProfile
          company={company}
          type="readonly"
          visualOnlyWebsiteLink={false}
        />
      </div>

      <h2 className="mt-8 mb-4 text-xl font-medium md:shrink-0">
        Sobre a empresa
      </h2>

      <hr className="hidden mt-4 border-background-700 md:block" />

      <div className="mt-4 md:pr-2 md:min-h-0 md:flex-1 md:overflow-y-auto md:mask-[linear-gradient(to_bottom,transparent,black_10px)]">
        <ExpandableText>{company.bio}</ExpandableText>
      </div>
    </section>
  );
}
