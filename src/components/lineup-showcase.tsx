"use client";

import Link from "next/link";
import { useState } from "react";
import type { Photo } from "@/lib/media";
import { ThemedImage } from "./themed-image";

export type LineupItem = {
  slug: string;
  name: string;
  brand: string;
  tagline: string;
  bestFor: string;
  price: string;
  href: string;
  photo: Photo;
};

// Home lineup. Wide screens: one large picture beside the list of pairs; pointing at
// (or tabbing to) a row shows that pair, pressing it opens its page. Phones: large
// cards that slide sideways. Every row and card is a plain link, so it works without script.
export function LineupShowcase({ items }: { items: LineupItem[] }) {
  const [active, setActive] = useState(0);
  const current = items[active];

  return (
    <>
      <div className="hidden gap-6 lg:grid lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7" data-reveal>
          <div className="relative aspect-[3/2] overflow-hidden rounded-3xl bg-product">
            {items.map((item, i) => (
              <ThemedImage
                key={item.slug}
                photo={item.photo}
                alt={i === active ? item.name : ""}
                fill
                sizes="58vw"
                className={`object-cover transition-[opacity,scale] duration-700 ease-[var(--ease-out)] motion-reduce:transition-none ${
                  i === active
                    ? "scale-100 opacity-100"
                    : "scale-[1.04] opacity-0"
                }`}
              />
            ))}
          </div>
          <p className="mt-5 text-small text-muted">{current.brand}</p>
          <p className="mt-1 max-w-[40ch] text-lead">{current.tagline}</p>
        </div>

        <ul
          className="lg:col-span-5"
          data-reveal
          style={{ "--d": "90ms" } as React.CSSProperties}
        >
          {items.map((item, i) => (
            <li key={item.slug}>
              <Link
                href={item.href}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={`group flex min-h-20 items-center gap-4 rounded-2xl px-5 py-4 transition-colors duration-[var(--dur-base)] ${
                  i === active ? "bg-surface" : ""
                }`}
              >
                <span className="flex-1">
                  <span className="block text-lead font-medium">
                    {item.name}
                  </span>
                  <span className="mt-0.5 block text-small text-muted">
                    {item.bestFor}
                  </span>
                </span>
                <span className="nums font-semibold">{item.price}</span>
                <span
                  aria-hidden="true"
                  className={`arrow transition-opacity ${i === active ? "opacity-100" : "opacity-0"}`}
                >
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <ul className="-mx-margin flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-margin px-margin pb-2 [scrollbar-width:none] lg:hidden">
        {items.map((item) => (
          <li
            key={item.slug}
            className="w-[78%] shrink-0 snap-start sm:w-[46%]"
          >
            <Link href={item.href} className="group block">
              <span className="relative block aspect-[4/3] overflow-hidden rounded-2xl bg-product">
                <ThemedImage
                  photo={item.photo}
                  alt=""
                  fill
                  sizes="(min-width: 640px) 46vw, 78vw"
                  className="object-cover"
                />
              </span>
              <span className="mt-4 block text-small text-muted">
                {item.brand}
              </span>
              <span className="mt-0.5 block text-lead font-medium group-hover:underline">
                {item.name}
              </span>
              <span className="mt-0.5 block text-small text-muted">
                {item.bestFor}
              </span>
              <span className="nums mt-2 block font-semibold">
                {item.price}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
