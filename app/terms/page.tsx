import { LegalBlocks, LegalDocument } from "@/components/LegalDocument";
import { termsOfService } from "@/lib/legal-content";
import { pageMetadata } from "@/lib/metadata";
import { LEGAL_EFFECTIVE_DATE } from "@/lib/site";

export const metadata = pageMetadata({
  title: termsOfService.title,
  description: termsOfService.description,
  path: "/terms/",
});

export default function TermsPage() {
  return (
    <LegalDocument
      kicker={termsOfService.kicker}
      title={termsOfService.title}
      effective={LEGAL_EFFECTIVE_DATE}
      lede={termsOfService.lede}
    >
      <LegalBlocks sections={termsOfService.sections} />
    </LegalDocument>
  );
}
