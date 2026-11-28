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
    <section>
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

      <h2 className="mt-8 mb-4 text-xl font-medium">Sobre a empresa</h2>
      <ExpandableText>{company.bio}</ExpandableText>
    </section>
  );
}
