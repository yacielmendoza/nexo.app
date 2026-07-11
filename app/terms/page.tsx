import type { Metadata } from "next";
import { SITE } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of service for ${SITE.legalName}.`,
  alternates: { canonical: `${SITE.url}/terms` },
  robots: { index: false },
};

export default function TermsPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <h1 className="text-4xl font-bold tracking-tight text-white">Terms of Service</h1>
      <p className="mt-3 text-sm text-ink-400">Last updated: July 10, 2026</p>

      <div className="mt-10 space-y-8 text-base leading-relaxed text-ink-200">
        <div>
          <h2 className="text-xl font-bold text-white">1. Agreement</h2>
          <p className="mt-3">
            These terms govern your use of {SITE.url} and the creative services
            provided by {SITE.legalName} (&quot;Nexoz Studio&quot;). By purchasing a
            subscription or project, you agree to these terms.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-white">2. Services</h2>
          <p className="mt-3">
            Nexoz Studio provides visual content production — including ad creatives,
            product imagery, brand identity, social content, and visualizations
            — produced with AI-assisted tools under human creative direction.
            Deliverables, quantities, and turnaround times are defined by the
            plan or project scope you purchase.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-white">3. Subscriptions and billing</h2>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>Subscriptions bill monthly in advance and renew automatically.</li>
            <li>You may pause, upgrade, downgrade, or cancel effective the next billing cycle — no long-term commitment.</li>
            <li>Fixed-scope projects require 50% payment to begin and the balance before final file delivery.</li>
            <li>Turnaround times are business days and begin when we have the materials and information needed to start.</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-bold text-white">4. Revisions and acceptance</h2>
          <p className="mt-3">
            Plans include unlimited reasonable revisions to delivered concepts
            within the active subscription or project period. Deliverables are
            considered accepted 14 days after delivery if no revision is
            requested.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-white">5. Ownership and license</h2>
          <p className="mt-3">
            Upon full payment, you own full commercial usage rights to final
            delivered assets. Nexoz Studio retains the right to display delivered work
            in its portfolio unless you request otherwise in writing. You are
            responsible for the materials you provide — you warrant that you
            have the rights to any photos, logos, or content you send us.
          </p>
          <p className="mt-3">
            Note on AI-generated content: purely AI-generated imagery may have
            limited copyright protection under current US law. You receive full
            usage rights from us; we make no warranty of copyright
            registrability of any particular asset.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-white">6. Client responsibilities</h2>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>Provide accurate briefs, materials, and timely feedback.</li>
            <li>Ensure your use of deliverables complies with platform policies (e.g., Meta, Amazon, Google) and applicable advertising law, including truth-in-advertising and industry-specific rules.</li>
            <li>Obtain any consents required for likenesses or trademarks you ask us to include.</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-bold text-white">7. Disclaimers</h2>
          <p className="mt-3">
            Visualizations (e.g., remodel renderings, virtual staging) are
            illustrative sales aids, not construction documents, engineering
            drawings, or exact product representations. Marketing performance
            depends on many factors; we do not guarantee specific business
            results. Services are provided &quot;as is&quot; to the maximum
            extent permitted by law.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-white">8. Limitation of liability</h2>
          <p className="mt-3">
            To the maximum extent permitted by law, Nexoz Studio&apos;s total liability
            arising from the services is limited to the amounts you paid us in
            the three months preceding the claim. Nexoz Studio is not liable for
            indirect, incidental, or consequential damages.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-white">9. Termination</h2>
          <p className="mt-3">
            Either party may end a subscription effective the next billing
            cycle. We may suspend service for non-payment or misuse. Sections
            5–8 survive termination.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-white">10. Governing law</h2>
          <p className="mt-3">
            These terms are governed by the laws of the State of Florida, USA,
            without regard to conflict-of-law rules. Disputes will be resolved
            in the state or federal courts located in Florida.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-white">11. Contact</h2>
          <p className="mt-3">
            Questions about these terms:{" "}
            <a href={`mailto:${SITE.email}`} className="text-signal-300 underline">
              {SITE.email}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
