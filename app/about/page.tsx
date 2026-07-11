import type { Metadata } from "next";
import { CtaSection } from "@/components/CtaSection";
import { SITE } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Nexoz Studio is an AI-powered visual production team built on one belief: small businesses deserve big-brand creative. Human direction, AI production, small-business prices.",
  alternates: { canonical: `${SITE.url}/about` },
};

const VALUES = [
  {
    title: "Outcomes over outputs",
    body: "We don't sell images. We sell more booked jobs, more orders, more patients, more listings sold. Every asset is designed backward from the business result it needs to produce.",
  },
  {
    title: "Human taste, machine speed",
    body: "AI is our production engine, not our creative director. A human with taste decides what's on-brand, what converts, and what ships. The machine just makes that judgment affordable.",
  },
  {
    title: "Small business is the main event",
    body: "Big brands have agencies. SMBs have been priced out of great creative for decades. Our entire model — pricing, speed, process — is built for the roofer, the dentist, the seller, the restaurant.",
  },
  {
    title: "Speed is a feature",
    body: "A creative that arrives in three weeks is a creative that missed the promotion. We build for 48–72 hour turnarounds because your business moves weekly, not quarterly.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 h-[24rem] w-[50rem] -translate-x-1/2 rounded-full bg-signal-500/15 blur-3xl"
        />
        <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-20 sm:px-6">
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Big-brand creative was never supposed to be a luxury
          </h1>
          <div className="mt-8 max-w-2xl space-y-5 text-lg leading-relaxed text-ink-200">
            <p>
              For decades, world-class visuals required a world-class budget:
              photographers, studios, agencies, retainers. Small businesses —
              the ones whose next customer literally depends on looking
              credible — were priced out.
            </p>
            <p>
              AI image generation changed the economics. What it didn&apos;t
              change is the need for taste: knowing what converts, what&apos;s
              on-brand, what a Meta ad needs that a menu doesn&apos;t.
            </p>
            <p>
              <strong className="text-white">
                Nexoz Studio pairs senior creative direction with an AI production
                engine
              </strong>{" "}
              — so a five-person business gets the visual firepower of a
              hundred-person brand, at a price that makes sense, at the speed
              their business actually moves.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-white/5 bg-ink-900/50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight text-white">
            What we believe
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {VALUES.map((v) => (
              <div key={v.title} className="card-surface rounded-2xl p-6">
                <h3 className="text-lg font-bold text-white">{v.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-200">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-3xl font-bold tracking-tight text-white">
          Radical honesty about AI
        </h2>
        <div className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-ink-200">
          <p>
            Yes, we use AI image generation — that&apos;s the whole point.
            It&apos;s why we can deliver in days what used to take weeks, and
            charge hundreds where agencies charge thousands.
          </p>
          <p>
            And yes, a human directs everything. Raw AI output is not
            client-ready: hands are wrong, text is garbled, brand is off. Our
            job is the judgment layer — prompting, curating, compositing,
            correcting, and quality-checking until it&apos;s indistinguishable
            from top-tier agency work. You get the economics of AI with the
            standards of a creative director.
          </p>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
