import type { Metadata } from "next";
import { company } from "@/lib/site-data";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms governing use of ${company.name} websites and digital services.`,
};

export default function TermsPage() {
  return (
    <div className="py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Legal"
          title="Terms of use"
          subtitle="By accessing our digital properties, you agree to the following baseline conditions. Formal master services agreements supersede where executed."
        />
        <div className="space-y-6 text-sm leading-relaxed text-muted">
          <p>
            Content on this site is provided for informational purposes and does
            not constitute binding commercial terms. Project scope, fees, and
            deliverables are defined in executed contracts.
          </p>
          <p>
            You agree not to misuse interactive features, attempt unauthorized
            access to systems, or deploy automated scraping that degrades service
            quality for other visitors.
          </p>
          <p>
            Trademarks, visual assets, and editorial materials remain the property
            of {company.name} or respective licensors. Limited quotation is
            permitted with attribution for non-commercial reference.
          </p>
          <p>
            Liability is limited to the fullest extent permitted under applicable
            law; use of this site is at your own risk. Disputes shall be
            governed by the laws of Ghana unless expressly agreed otherwise in
            writing.
          </p>
        </div>
      </div>
    </div>
  );
}
