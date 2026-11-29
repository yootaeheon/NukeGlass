import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/contact";
import { localePath } from "@/i18n/config";
import { pageAlternates, resolveLang } from "@/i18n/server";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/guide">): Promise<Metadata> {
  const { lang, dict } = await resolveLang(params);
  return {
    title: dict.pairing.metaTitle,
    description: dict.pairing.metaDescription,
    alternates: pageAlternates(lang, "/guide"),
  };
}

// One picture per step, in the order of dict.pairing.steps. The pictures are generated
// stand-ins (Higgsfield) and are covered by the footer's "illustrative" note.
// The steps follow Meta's own pairing help (case light flashes blue; otherwise hold the
// button on the back of the case for 5 seconds): check them again if Meta changes the flow.
const STEP_PICTURES = [1, 2, 3, 4].map((n) => `/guide/pair-${n}.jpg`);

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export default async function PairingGuidePage({
  params,
}: PageProps<"/[lang]/guide">) {
  const { lang, dict } = await resolveLang(params);
  const t = dict.pairing;

  return (
    <>
      <section
        aria-labelledby="guide-page-title"
        className="mx-auto grid max-w-[1440px] gap-10 px-margin pb-16 pt-12 lg:grid-cols-12 lg:pb-24 lg:pt-20"
      >
        <div className="lg:col-span-7">
          <h1
            id="guide-page-title"
            className="display text-display"
            data-reveal
          >
            {t.title}
          </h1>
          <p className="mt-6 max-w-[40ch] text-lead" data-reveal style={d(90)}>
            {t.intro}
          </p>
        </div>
        <div
          className="rounded-2xl bg-surface p-6 lg:col-span-4 lg:col-start-9 lg:self-end"
          data-reveal
          style={d(160)}
        >
          <h2 className="font-medium">{t.needTitle}</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5">
            {t.need.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section
        aria-labelledby="guide-steps-title"
        className="mx-auto max-w-[1440px] px-margin"
      >
        <h2 id="guide-steps-title" className="sr-only">
          {t.stepsTitle}
        </h2>
        <ol className="space-y-16 lg:space-y-24">
          {t.steps.map((step, i) => (
            <li
              key={step.title}
              className="grid gap-6 lg:grid-cols-12 lg:items-center"
            >
              <div
                className={`relative aspect-[3/2] overflow-hidden rounded-3xl bg-product lg:col-span-7 ${i % 2 ? "lg:order-2 lg:col-start-6" : ""}`}
                data-reveal="media"
              >
                <Image
                  src={STEP_PICTURES[i]}
                  alt={step.alt}
                  fill
                  priority={i === 0}
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div
                className={`lg:col-span-4 ${i % 2 ? "lg:order-1 lg:col-start-1" : "lg:col-start-9"}`}
                data-reveal
                style={d(90)}
              >
                <p
                  className="nums grid size-11 place-items-center rounded-full bg-accent font-semibold text-on-accent"
                  aria-hidden="true"
                >
                  {i + 1}
                </p>
                <h3 className="head mt-5 text-[clamp(1.5rem,1.2rem+1.2vw,2.25rem)]">
                  {step.title}
                </h3>
                <p className="mt-4 max-w-[46ch]">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section
        aria-labelledby="guide-help-title"
        className="mx-auto grid max-w-[1440px] gap-10 px-margin pt-section lg:grid-cols-12"
      >
        <h2
          id="guide-help-title"
          className="display text-[clamp(2.25rem,1.4rem+3vw,4.5rem)] lg:col-span-5"
          data-reveal
        >
          {t.helpTitle}
        </h2>
        <div className="lg:col-span-6 lg:col-start-7">
          {t.help.map((f, i) => (
            <details
              key={f.q}
              className="group py-1"
              open={i === 0}
              data-reveal
              style={d(i * 50)}
            >
              <summary className="flex min-h-16 items-center gap-4 py-4 text-lead font-medium transition-colors hover:text-accent">
                <span className="flex-1">{f.q}</span>
                <span
                  className="plus grid size-10 shrink-0 place-items-center rounded-full bg-surface text-lead"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <p className="answer max-w-[56ch] pb-6 pr-14">{f.a}</p>
            </details>
          ))}
          <p className="mt-8">
            {t.contact}{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="link font-medium">
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>
      </section>

      <section
        aria-labelledby="guide-return-title"
        className="mx-auto max-w-[1440px] px-margin py-section"
      >
        <div className="grid gap-8 rounded-3xl bg-surface p-8 lg:grid-cols-12 lg:p-12">
          <h2
            id="guide-return-title"
            className="head text-[clamp(1.5rem,1.2rem+1.2vw,2.25rem)] lg:col-span-4"
          >
            {t.returnTitle}
          </h2>
          <ul className="list-disc space-y-2 pl-5 lg:col-span-5">
            {dict.returnChecklist.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="lg:col-span-3 lg:justify-self-end">
            <Link
              href={localePath(lang, "/book")}
              className="btn btn-primary w-full lg:w-auto"
            >
              {t.cta}{" "}
              <span className="arrow ml-3" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
