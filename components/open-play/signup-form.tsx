import { useState } from "react";
import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import { useRouter } from "next/router";

import type { OpenPlaySpots } from "./hoodies";

export function OpenPlaySignupForm({
  spots,
  onSignedUp,
}: {
  spots: OpenPlaySpots | null;
  onSignedUp: () => void;
}) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [doneEmail, setDoneEmail] = useState("");
  const full = spots?.full === true;

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setError("");

    if (full) {
      setError("All 10 spots are taken.");

      return;
    }

    setPending(true);

    try {
      const response = await fetch("/api/open-play-volunteers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, _honeypot: honeypot }),
      });
      const data = (await response.json().catch(() => ({}))) as {
        success?: boolean;
        message?: string;
        code?: string;
      };

      if (data.code === "unbound") {
        await router.push("/test");

        return;
      }

      if (!response.ok || !data.success) {
        setError(data.message || "That didn't go through. Try again.");

        return;
      }

      setDoneEmail(email.trim());
      onSignedUp();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setPending(false);
    }
  }

  if (doneEmail) {
    return (
      <div className="rounded-3xl border border-dink-lime/50 bg-dink-lime/10 p-8">
        <p className="font-display text-4xl uppercase text-white">You&apos;re in</p>
        <p className="mt-3 max-w-xl text-base leading-7 text-gray-300">
          Open the app and sign in with {doneEmail}. We&apos;ll ask you to pick
          your hoodie there. The session date is still TBA.
        </p>
      </div>
    );
  }

  return (
    <form noValidate className="flex flex-col gap-5" onSubmit={submit}>
      <input
        aria-hidden="true"
        autoComplete="off"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
        name="_honeypot"
        tabIndex={-1}
        type="text"
        value={honeypot}
        onChange={(event) => setHoneypot(event.target.value)}
      />

      <Input
        isRequired
        label="Email on your app account"
        type="email"
        value={email}
        variant="bordered"
        onValueChange={setEmail}
      />

      {error ? <p className="text-sm text-red-400">{error}</p> : null}

      <Button
        className="h-12 bg-dink-lime px-8 font-bold uppercase text-black hover:bg-dink-lime-dark"
        isDisabled={full}
        isLoading={pending}
        radius="full"
        size="lg"
        type="submit"
      >
        {full ? "All 10 spots are taken" : "Sign up to test"}
      </Button>
    </form>
  );
}
