import type { Metadata } from "next";
import { company } from "@/lib/site-data";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "Privacy & GDPR",
  description: `Data protection statement for ${company.name} digital properties and client portals.`,
};

export default function PrivacyPage() {
  return (
    <div className="py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Legal"
          title="Privacy, data protection, and GDPR alignment"
          subtitle="This overview describes how we approach personal and business data across engagements. Formal Data Processing Agreements are available for enterprise clients."
        />
        <div className="max-w-none space-y-6 text-sm leading-relaxed text-muted">
          <p>
            {company.name} processes information to deliver consulting,
            technology implementation, and managed services. We apply
            minimization, role-based access, encryption in transit and at rest
            where applicable, and continuous monitoring of critical systems.
          </p>
          <p>
            Where GDPR or analogous frameworks apply, we support data subject
            requests, incident notification procedures, and subprocessors
            disclosure. International transfers leverage standard contractual
            clauses or equivalent safeguards.
          </p>
          <p>
            Marketing communications are opt-in; analytics use aggregated
            signals without reselling personal data. Client portal access is
            protected with modern authentication concepts, session controls, and
            audit trails.
          </p>
          <p className="text-foreground">
            For privacy requests:{" "}
            <a href={`mailto:${company.email}`} className="text-electric hover:underline">
              {company.email}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
