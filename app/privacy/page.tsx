import type { Metadata } from "next";
import { SITE } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for ${SITE.legalName}.`,
  alternates: { canonical: `${SITE.url}/privacy` },
  robots: { index: false },
};

export default function PrivacyPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <h1 className="text-4xl font-bold tracking-tight text-white">Privacy Policy</h1>
      <p className="mt-3 text-sm text-ink-400">Last updated: July 10, 2026</p>

      <div className="prose-nexo mt-10 space-y-8 text-base leading-relaxed text-ink-200">
        <div>
          <h2 className="text-xl font-bold text-white">1. Who we are</h2>
          <p className="mt-3">
            {SITE.legalName} (&quot;Nexoz Studio,&quot; &quot;we,&quot; &quot;us&quot;)
            operates {SITE.url}. This policy explains what personal information
            we collect, how we use it, and the choices you have. Questions:{" "}
            <a href={`mailto:${SITE.email}`} className="text-signal-300 underline">
              {SITE.email}
            </a>
            .
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-white">2. Information we collect</h2>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>
              <strong className="text-white">Information you provide:</strong>{" "}
              name, email, business name, industry, budget range, and project
              details submitted through our forms or by email.
            </li>
            <li>
              <strong className="text-white">Client materials:</strong> photos,
              logos, and brand assets you send us to produce your deliverables.
            </li>
            <li>
              <strong className="text-white">Usage data:</strong> anonymized
              analytics about how visitors use our site (pages viewed, device
              type, approximate region). We use privacy-respecting analytics and
              do not sell this data.
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-bold text-white">3. How we use information</h2>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>To respond to your inquiries and deliver our services</li>
            <li>To produce, revise, and deliver creative work you commission</li>
            <li>To send service communications and, with consent, marketing emails (unsubscribe anytime)</li>
            <li>To improve our website and offering</li>
            <li>To comply with legal obligations</li>
          </ul>
          <p className="mt-3">
            We do not sell your personal information. We share it only with
            service providers who help us operate (e.g., hosting, email, form
            storage), bound by confidentiality.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-white">4. Client materials and AI tools</h2>
          <p className="mt-3">
            Producing your deliverables may involve processing the materials you
            provide with third-party AI generation and editing tools. We only
            submit materials necessary for the work, and we do not use your
            materials to train models. Your final deliverables belong to you.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-white">5. Data retention</h2>
          <p className="mt-3">
            Lead and client records are kept while the relationship is active
            and for a reasonable period afterward for legal and accounting
            purposes. You may request deletion at any time (see below).
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-white">6. Your rights</h2>
          <p className="mt-3">
            Depending on your state (including under the California Consumer
            Privacy Act), you may have the right to access, correct, delete, or
            receive a copy of your personal information, and to opt out of
            certain processing. To exercise any right, email{" "}
            <a href={`mailto:${SITE.email}`} className="text-signal-300 underline">
              {SITE.email}
            </a>
            . We will respond within the timeframe required by law and will not
            discriminate against you for exercising your rights.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-white">7. Cookies</h2>
          <p className="mt-3">
            We use minimal cookies necessary for site functionality and
            analytics. You can control cookies through your browser settings.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-white">8. Security</h2>
          <p className="mt-3">
            We use industry-standard safeguards — encrypted transport,
            access-controlled storage, and reputable infrastructure providers —
            to protect your information. No method of transmission is 100%
            secure, but we work to protect your data proportionate to its
            sensitivity.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-white">9. Children</h2>
          <p className="mt-3">
            Our services are for businesses and are not directed to children
            under 13. We do not knowingly collect information from children.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-white">10. Changes</h2>
          <p className="mt-3">
            We may update this policy from time to time. Material changes will
            be reflected by the &quot;last updated&quot; date above, and — for
            active clients — notified by email.
          </p>
        </div>
      </div>
    </section>
  );
}
