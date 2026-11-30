import { useState } from "react";
import { Button } from "@heroui/button";
import { Input } from "@heroui/input";

import { BACKEND_URL } from "@/lib/ambassadors";

import type { OpenPlaySpots } from "./hoodies";

function formatPhoneNumber(value: string) {
  const cleaned = value.replace(/\D/g, "").slice(0, 10);

  if (cleaned.length <= 3) return cleaned;
  if (cleaned.length <= 6)
    return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3)}`;

  return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6, 10)}`;
}

export function OpenPlaySignupForm({
  spots,
  onSignedUp,
}: {
  spots: OpenPlaySpots | null;
  onSignedUp: () => void;
}) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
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
      const response = await fetch(`${BACKEND_URL}/api/open-play-volunteers`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName,
          lastName,
          email,
          phone,
          _honeypot: honeypot,
        }),
      });
      const data = (await response.json().catch(() => ({}))) as {
        success?: boolean;
        message?: string;
      };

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

      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          isRequired
          label="First name"
          value={firstName}
          variant="bordered"
          onValueChange={setFirstName}
        />
        <Input
          isRequired
          label="Last name"
          value={lastName}
          variant="bordered"
          onValueChange={setLastName}
        />
        <Input
          isRequired
          label="Email"
          type="email"
          value={email}
          variant="bordered"
          onValueChange={setEmail}
        />
        <Input
          isRequired
          label="Phone"
          type="tel"
          value={phone}
          variant="bordered"
          onValueChange={(value) => setPhone(formatPhoneNumber(value))}
        />
      </div>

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
