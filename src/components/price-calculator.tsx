"use client";

import Link from "next/link";
import { useState } from "react";
import { ThemedImage } from "@/components/themed-image";
import { fmt } from "@/i18n/format";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { BOOKING_RULES, discountPct, priceForDays } from "@/lib/booking";
import type { Photo } from "@/lib/media";

export type LineupItem = {
  slug: string;
  name: string;
  brand: string;
  tagline: string;
  bestFor: string;
  dailyUsd: number;
  perDay: string;
  detailHref: string;
  bookHref: string;
  photo: Photo;
};

// Home: choose a pair and the number of days in one place. The large picture, its
// tagline and the total follow the chosen pair. Takes only the strings it shows, so the
// rest of the dictionary stays out of the client bundle.
export function PriceCalculator({
  items,
  t,
  dayLabels,
  detailsLabel,
}: {
  items: LineupItem[];
  t: Dictionary["home"];
  dayLabels: Pick<Dictionary["book"], "day" | "days">;
  detailsLabel: string;
}) {
  const [slug, setSlug] = useState(items[0].slug);
  const [days, setDays] = useState(5);
  const g = items.find((x) => x.slug === slug) ?? items[0];
  const sum = priceForDays(g.dailyUsd, days);
  const saved = g.dailyUsd * days - sum;
  const pct = discountPct(days);

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-6" data-ui>
      <div className="lg:col-span-7">
        <div className="relative aspect-[3/2] overflow-hidden rounded-3xl bg-product">
          {items.map((x) => (
            <ThemedImage
              key={x.slug}
              photo={x.photo}
              alt={x.slug === slug ? x.name : ""}
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              className={`object-cover transition-[opacity,scale] duration-700 ease-[var(--ease-out)] motion-reduce:transition-none ${
                x.slug === slug
                  ? "scale-100 opacity-100"
                  : "scale-[1.04] opacity-0"
              }`}
            />
          ))}
        </div>
        <div className="mt-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <div>
            <p className="text-small text-muted">{g.brand}</p>
            <p className="mt-1 max-w-[40ch] text-lead">{g.tagline}</p>
          </div>
          <Link
            href={g.detailHref}
            className="link inline-flex min-h-12 items-center font-medium"
          >
            {detailsLabel}{" "}
            <span className="arrow ml-2" aria-hidden="true">
              →
            </span>
          </Link>
        </div>
      </div>

      <div className="lg:col-span-5">
        <fieldset>
          <legend className="sr-only">{t.calcGlasses}</legend>
          {items.map((x) => (
            <label key={x.slug} className="block cursor-pointer">
              <input
                type="radio"
                name="calc-model"
                value={x.slug}
                checked={x.slug === slug}
                onChange={() => setSlug(x.slug)}
                className="peer sr-only"
              />
              <span className="flex min-h-16 items-center gap-4 rounded-2xl px-5 py-3 transition-colors duration-[var(--dur-base)] hover:bg-surface/60 peer-checked:bg-surface peer-focus-visible:outline-2 peer-focus-visible:outline-accent">
                <span className="flex-1">
                  <span className="block text-lead font-medium">{x.name}</span>
                  <span className="mt-0.5 block text-small text-muted">
                    {x.bestFor}
                  </span>
                </span>
                <span className="nums font-semibold">{x.perDay}</span>
              </span>
            </label>
          ))}
        </fieldset>

        <div className="mt-6 px-5">
          <label
            htmlFor="calc-days"
            className="flex items-baseline justify-between font-medium"
          >
            <span>{t.calcDays}</span>
            <span className="nums text-lead">
              {fmt(days === 1 ? dayLabels.day : dayLabels.days, { n: days })}
            </span>
          </label>
          <input
            id="calc-days"
            type="range"
            min={1}
            max={BOOKING_RULES.maxDays}
            value={days}
            onChange={(e) => setDays(Number(e.target.value))}
            className="range mt-2"
          />
          <p className="mt-2 text-small text-muted">{t.calcBody}</p>
        </div>

        <div className="mt-6 rounded-2xl bg-surface p-6" aria-live="polite">
          <p className="text-small text-muted">{t.calcTotal}</p>
          <div className="mt-1 flex flex-wrap items-end justify-between gap-4">
            <p className="nums head text-[clamp(2.75rem,2rem+3vw,4.5rem)] leading-none">
              <span
                key={sum}
                className="inline-block animate-[fade_360ms_var(--ease-out)_both] motion-reduce:animate-none"
              >
                ${sum}
              </span>
              {pct > 0 && (
                <span className="ml-3 align-middle text-lead font-medium text-accent">
                  −{pct}%
                </span>
              )}
            </p>
            <Link
              href={g.bookHref}
              className="btn btn-primary w-full sm:w-auto"
            >
              {t.calcBook}{" "}
              <span className="arrow ml-3" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
          <p className="mt-4 text-ink">
            {fmt(t.calcPerDay, {
              n: (sum / days).toFixed(days > 1 && sum % days ? 2 : 0),
            })}
          </p>
          <p className="mt-1 text-small text-muted">
            {saved > 0 ? fmt(t.calcSave, { n: saved }) : t.calcNoSave}
          </p>
        </div>
      </div>
    </div>
  );
}
