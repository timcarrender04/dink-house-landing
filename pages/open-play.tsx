import type { GetServerSideProps } from "next";

import { Button } from "@heroui/button";
import NextLink from "next/link";
import { useState } from "react";

import { OpenPlaySignupForm } from "@/components/open-play/signup-form";
import type { OpenPlaySpots } from "@/components/open-play/hoodies";
import DefaultLayout from "@/layouts/default";
import { backendJson } from "@/lib/ambassadors";

export const getServerSideProps: GetServerSideProps<{
  spots: OpenPlaySpots | null;
}> = async () => ({
  props: {
    spots: await backendJson<OpenPlaySpots>("/api/open-play-volunteers"),
  },
});

export default function OpenPlayHoodiePage({
  spots: initialSpots,
}: {
  spots: OpenPlaySpots | null;
}) {
  const [spots, setSpots] = useState(initialSpots);
  const [downloaded, setDownloaded] = useState<boolean | null>(null);
  const spotsLabel = spots
    ? spots.full
      ? "Full"
      : `${spots.spotsLeft} left`
    : "10 spots";

  return (
    <DefaultLayout title="Open Play Hoodie | The Dink House">
      <section className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 pt-16 pb-12 sm:px-6 sm:pt-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:px-8">
        <div className="flex flex-col items-start gap-5">
          <span className="rounded-full bg-dink-lime px-3 py-1 text-xs font-bold uppercase tracking-wider text-black">
            Open play testers
          </span>
          <h1 className="font-display text-[clamp(40px,7vw,84px)] uppercase leading-[0.95]">
            <span className="block text-white">Test the</span>
            <span className="inline-block bg-dink-lime px-2 text-black">
              app.
            </span>
          </h1>
          <p className="max-w-xl text-base leading-7 text-default-500 sm:text-lg">
            Ten players help test open play check-in and the paddle stack.
            Sign up here, then pick your hoodie in the app. The session date
            is still TBA.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: "Spots", value: spotsLabel },
            { label: "Hoodie", value: "One each" },
            { label: "Sizes", value: "S–XXL" },
            { label: "Date", value: "TBA" },
          ].map((fact) => (
            <div
              key={fact.label}
              className="rounded-3xl border border-white/10 bg-black/60 p-5"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-dink-lime">
                {fact.label}
              </p>
              <p className="mt-2 font-display text-3xl uppercase text-white sm:text-4xl">
                {fact.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section
        className="mx-auto w-full max-w-3xl scroll-mt-24 px-4 py-12 sm:px-6 lg:px-8"
        id="signup"
      >
        <h2 className="mb-2 text-3xl font-bold sm:text-4xl">
          Have you downloaded the{" "}
          <span className="text-dink-lime">app?</span>
        </h2>
        <p className="mb-8 text-default-500">
          The hoodie is chosen in the app, after you sign in with the email
          you leave here.
        </p>
        <div className="mb-8 flex flex-wrap gap-3">
          <Button
            className={`h-12 px-8 font-bold uppercase ${
              downloaded === true
                ? "bg-dink-lime text-black"
                : "bg-black text-white"
            }`}
            radius="full"
            size="lg"
            variant={downloaded === true ? "solid" : "bordered"}
            onPress={() => setDownloaded(true)}
          >
            Yes
          </Button>
          <Button
            as={NextLink}
            className="h-12 border-white/20 bg-black px-8 font-bold uppercase text-white"
            href="/test"
            radius="full"
            size="lg"
            variant="bordered"
          >
            Not yet
          </Button>
        </div>

        {downloaded ? (
          <div className="rounded-3xl border border-white/10 bg-black/60 p-5 sm:p-8">
            <p className="mb-6 text-default-500">
              {spots?.full
                ? "All 10 spots are taken."
                : "Leave your name and the email you use in the app. We'll notify you there to pick a size."}
            </p>
            <OpenPlaySignupForm
              spots={spots}
              onSignedUp={() =>
                setSpots((current) =>
                  current
                    ? {
                        ...current,
                        taken: current.taken + 1,
                        spotsLeft: Math.max(0, current.spotsLeft - 1),
                        full: current.spotsLeft - 1 <= 0,
                      }
                    : current,
                )
              }
            />
          </div>
        ) : (
          <p className="text-default-500">
            Not yet? Get the app from the tester page, then come back and sign
            up.
          </p>
        )}
      </section>
    </DefaultLayout>
  );
}
