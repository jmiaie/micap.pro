import { LegalBlocks, LegalDocument } from "@/components/LegalDocument";
import { privacyPolicy } from "@/lib/legal-content";
import { pageMetadata } from "@/lib/metadata";
import { LEGAL_EFFECTIVE_DATE } from "@/lib/site";

export const metadata = pageMetadata({
  title: privacyPolicy.title,
  description: privacyPolicy.description,
  path: "/privacy/",
});

export default function PrivacyPage() {
  return (
    <LegalDocument
      kicker={privacyPolicy.kicker}
      title={privacyPolicy.title}
      effective={LEGAL_EFFECTIVE_DATE}
      lede={privacyPolicy.lede}
    >
      <LegalBlocks sections={privacyPolicy.sections} />
    </LegalDocument>
  );
}
