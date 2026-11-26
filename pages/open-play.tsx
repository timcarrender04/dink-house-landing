import { useEffect, useState } from "react";
import { Button } from "@heroui/button";
import Image from "next/image";
import type { GetServerSideProps } from "next";

import { SignupForm } from "@/components/open-play-signup/signup-form";
import {
  DESIGNS,
  spotsLabel,
  type DesignKey,
  type VolunteerCount,
} from "@/components/open-play-signup/options";
import DefaultLayout from "@/layouts/default";
import { getBackendUrl } from "@/lib/backend";

const FACTS = [
  { label: "Spots", value: "10 players" },
  { label: "Date", value: "TBA" },
  {
    label: "You test",
    lines: ["Check-in", "Open play DHL score", "Digital paddle stacking"],
  },
  { label: "You get", value: "A hoodie" },
] as const;

function isCount(value: unknown): value is VolunteerCount {
  if (!value || typeof value !== "object") return false;

  const count = value as VolunteerCount;

  return (
    typeof count.taken === "number" &&
    typeof count.cap === "number" &&
    typeof count.spotsLeft === "number" &&
    typeof count.full === "boolean"
  );
}

export const getServerSideProps: GetServerSideProps<{
  count: VolunteerCount | null;
}> = async () => {
  try {
    const response = await fetch(`${getBackendUrl()}/api/open-play-volunteers`);

    if (!response.ok) return { props: { count: null } };

    const count = (await response.json()) as unknown;

    return { props: { count: isCount(count) ? count : null } };
  } catch {
    return { props: { count: null } };
  }
};

export default function OpenPlayPage({
  count: initialCount,
}: {
  count: VolunteerCount | null;
}) {
  const [count, setCount] = useState(initialCount);
  const [design, setDesign] = useState<DesignKey | "">("");
  const [closed, setClosed] = useState(initialCount?.full ?? false);

  useEffect(() => {
    let stopped = false;

    async function load() {
      try {
        const response = await fetch("/api/open-play-volunteers");

        if (!response.ok) return;

        const next = (await response.json()) as unknown;

        if (!stopped && isCount(next)) {
          setCount(next);
          if (next.full) setClosed(true);
        }
      } catch {
        // The form still posts. A full roster comes back from that request.
      }
    }

    load();

    return () => {
      stopped = true;
    };
  }, []);

  const choose = (key: DesignKey) => {
    setDesign(key);
    document.getElementById("signup")?.scrollIntoView({ behavior: "smooth" });
  };

  const spots = !count
    ? "10 spots. Date TBA"
    : count.full
      ? "All 10 spots are taken"
      : `${spotsLabel(count)}. Date TBA`;

  return (
    <DefaultLayout title="Test Open Play | The Dink House">
      <div className="bg-dink-lime text-black">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-1 px-4 py-4 text-center">
          <p className="font-display text-4xl uppercase leading-none sm:text-5xl">
            Date TBA
          </p>
          <p className="text-sm font-semibold leading-5 sm:text-base">
            {count?.full
              ? "All 10 spots are taken. We'll email the players who signed up when the date is set."
              : `${spots}. We'll email you when the session is set.`}
          </p>
        </div>
      </div>

      <section className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 pt-16 pb-12 sm:px-6 sm:pt-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:px-8">
        <div className="flex flex-col items-start gap-5">
          <span className="rounded-full bg-dink-lime px-3 py-1 text-xs font-bold uppercase tracking-wider text-black">
            Open play trial
          </span>
          <h1 className="font-display text-[clamp(40px,7vw,84px)] uppercase leading-[0.95]">
            <span className="block text-white">Help us test</span>
            <span className="inline-block bg-dink-lime px-2 text-black">
              open play.
            </span>
          </h1>
          <p className="max-w-xl text-base leading-7 text-default-500 sm:text-lg">
            We need 10 players to run through check-in and the paddle stack
            at location TBA. This will help us test the system and get feedback from players. You play, we watch the system, and you
            leave with a black hoodie in the design and size you pick. The date
            is still TBA.
          </p>
          <Button
            as="a"
            className="h-12 bg-dink-lime px-8 font-bold uppercase text-black hover:bg-dink-lime-dark"
            href="#designs"
            radius="full"
            size="lg"
          >
            Pick a hoodie
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {FACTS.map((fact) => (
            <div
              key={fact.label}
              className="rounded-3xl border border-white/10 bg-black/60 p-5"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-dink-lime">
                {fact.label}
              </p>
              {"lines" in fact ? (
                <ul className="mt-2 flex flex-col gap-1 text-sm font-semibold uppercase leading-5 text-white">
                  {fact.lines.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 font-display text-3xl uppercase text-white sm:text-4xl">
                  {fact.value}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      <section
        className="mx-auto w-full max-w-7xl scroll-mt-24 px-4 py-12 sm:px-6 lg:px-8"
        id="designs"
      >
        <h2 className="mb-2 text-3xl font-bold sm:text-4xl">
          Pick your <span className="text-dink-lime">hoodie</span>
        </h2>
        <p className="mb-8 max-w-2xl text-default-500">
          One black pullover. Five prints. Choose the one you want, then tell
          us your size.
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {DESIGNS.map((item) => {
            const active = design === item.key;

            return (
              <button
                key={item.key}
                aria-label={item.label}
                aria-pressed={active}
                className={`overflow-hidden rounded-2xl border text-left transition-colors ${
                  active
                    ? "border-dink-lime"
                    : "border-zinc-800 hover:border-dink-lime/60"
                }`}
                type="button"
                onClick={() => choose(item.key)}
              >
                <Image
                  alt=""
                  className="h-auto w-full"
                  height={1200}
                  src={item.image}
                  width={960}
                />
              </button>
            );
          })}
        </div>
      </section>

      <section
        className="mx-auto w-full max-w-3xl scroll-mt-24 px-4 py-12 sm:px-6 lg:px-8"
        id="signup"
      >
        <h2 className="mb-2 text-3xl font-bold sm:text-4xl">
          {closed ? (
            <span className="text-dink-lime">Roster is full</span>
          ) : (
            <>
              Sign up to <span className="text-dink-lime">test</span>
            </>
          )}
        </h2>
        <p className="mb-8 text-default-500">
          {closed
            ? "All 10 spots are taken. We'll email the players who signed up when the date is set."
            : "Check-in and the paddle stack are what we're testing. Leave your name, a way to reach you, and the hoodie you want."}
        </p>
        <div className="rounded-3xl border border-white/10 bg-black/60 p-5 sm:p-8">
          {closed ? (
            <p className="font-display text-4xl uppercase text-white">
              All 10 spots are taken
            </p>
          ) : (
            <SignupForm
              count={count}
              design={design}
              onFull={() => setClosed(true)}
            />
          )}
        </div>
      </section>
    </DefaultLayout>
  );
}
