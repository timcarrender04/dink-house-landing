import { useState } from "react";
import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalHeader,
} from "@heroui/modal";

import { AppTesterForm } from "@/components/app-tester/request-form";

import {
  SIZES,
  designByKey,
  spotsLabel,
  type DesignKey,
  type SizeKey,
  type VolunteerCount,
} from "./options";

type Fields = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  honeypot: string;
};

const EMPTY: Fields = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  honeypot: "",
};

function formatPhoneNumber(value: string) {
  const cleaned = value.replace(/\D/g, "").slice(0, 10);

  if (cleaned.length <= 3) return cleaned;
  if (cleaned.length <= 6)
    return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3)}`;

  return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6, 10)}`;
}

export function SignupForm({
  design,
  count,
  onFull,
}: {
  design: DesignKey | "";
  count: VolunteerCount | null;
  onFull: () => void;
}) {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [size, setSize] = useState<SizeKey | "">("");
  const [hasApp, setHasApp] = useState<boolean | null>(null);
  const [appSignedUp, setAppSignedUp] = useState(false);
  const [appModal, setAppModal] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState<{ designLabel: string; sizeLabel: string } | null>(
    null,
  );
  const chosen = design ? designByKey(design) : null;

  const setField = (name: keyof Fields, value: string) => {
    setFields((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  };

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    const next: Record<string, string> = {};

    if (hasApp === null) next.app = "Tell us if you've downloaded the app.";
    if (hasApp === false && !appSignedUp) {
      setAppModal(true);
      setErrors({});

      return;
    }
    if (!design) next.design = "Choose a hoodie design.";
    if (!size) next.size = "Choose a size.";
    if (!fields.firstName.trim()) next.firstName = "First name is required.";
    if (!fields.lastName.trim()) next.lastName = "Last name is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
      next.email = "Enter a valid email address.";
    }
    const digits = fields.phone.replace(/\D/g, "");

    if (digits.length !== 10) next.phone = "Enter a 10-digit phone number.";
    setErrors(next);
    if (Object.keys(next).length) return;

    setPending(true);
    setError("");
    try {
      const response = await fetch("/api/open-play-volunteers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: fields.firstName.trim(),
          lastName: fields.lastName.trim(),
          email: fields.email.trim(),
          phone: fields.phone,
          design,
          size,
          _honeypot: fields.honeypot,
        }),
      });
      const data = (await response.json().catch(() => ({}))) as {
        success?: boolean;
        message?: string;
        designLabel?: string;
        sizeLabel?: string;
      };

      if (response.status === 409 && /spots are taken/i.test(data.message || "")) {
        onFull();

        return;
      }
      if (!response.ok || !data.success) {
        setError(data.message || "That didn't go through. Try again.");

        return;
      }
      setDone({
        designLabel: data.designLabel || chosen?.label || "your hoodie",
        sizeLabel: data.sizeLabel || size.toUpperCase(),
      });
    } catch {
      setError("You seem to be offline. Try again.");
    } finally {
      setPending(false);
    }
  }

  if (done) {
    return (
      <div
        className="rounded-3xl border border-dink-lime/50 bg-dink-lime/10 p-8"
        role="status"
      >
        <p className="font-display text-4xl uppercase text-white">
          You&apos;re in
        </p>
        <p className="mt-3 max-w-xl text-base leading-7 text-gray-300">
          Thanks, {fields.firstName}. Your hoodie is {done.designLabel}, size{" "}
          {done.sizeLabel}. The session date is still TBA. We&apos;ll email{" "}
          {fields.email} when it&apos;s set.
        </p>
        <p className="mt-4 max-w-xl text-sm leading-6 text-amber-200">
          If you no-show or cancel, the hoodie is forfeited.
        </p>
      </div>
    );
  }

  return (
    <form noValidate className="flex flex-col gap-5" onSubmit={submit}>
      <input
        aria-hidden
        autoComplete="off"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
        name="_honeypot"
        tabIndex={-1}
        type="text"
        value={fields.honeypot}
        onChange={(event) => setField("honeypot", event.target.value)}
      />

      <fieldset>
        <legend className="mb-3 text-sm font-bold uppercase tracking-wider text-white">
          Have you downloaded the app?
        </legend>
        <div className="grid grid-cols-2 gap-2">
          {(
            [
              { value: true, label: "Yes" },
              { value: false, label: "No" },
            ] as const
          ).map((item) => {
            const active = hasApp === item.value;

            return (
              <button
                key={item.label}
                aria-pressed={active}
                className={`rounded-2xl border px-4 py-4 font-display text-2xl uppercase transition-colors ${
                  active
                    ? "border-dink-lime bg-dink-lime text-black"
                    : "border-white/15 bg-black text-white hover:border-dink-lime/60"
                }`}
                type="button"
                onClick={() => {
                  setHasApp(item.value);
                  setErrors((current) => ({ ...current, app: "" }));
                  if (!item.value) setAppModal(true);
                }}
              >
                {item.label}
              </button>
            );
          })}
        </div>
        <p className="mt-2 text-sm text-default-500">
          {appSignedUp
            ? "You're on the app list. Finish your hoodie signup below."
            : "Check-in and the paddle stack are in the member app."}
        </p>
        {errors.app ? (
          <p className="mt-2 text-sm text-danger">{errors.app}</p>
        ) : null}
      </fieldset>

      <div>
        <p className="text-sm font-bold uppercase tracking-wider text-white">
          Hoodie
        </p>
        <p className="mt-2 text-white">
          {chosen ? chosen.label : "Pick a design above."}
        </p>
        {errors.design ? (
          <p className="mt-2 text-sm text-danger">{errors.design}</p>
        ) : null}
      </div>

      <fieldset>
        <legend className="mb-3 text-sm font-bold uppercase tracking-wider text-white">
          Size
        </legend>
        <div className="grid grid-cols-5 gap-2">
          {SIZES.map((item) => {
            const active = size === item.key;

            return (
              <button
                key={item.key}
                aria-pressed={active}
                className={`rounded-2xl border px-2 py-4 font-display text-2xl uppercase transition-colors ${
                  active
                    ? "border-dink-lime bg-dink-lime text-black"
                    : "border-white/15 bg-black text-white hover:border-dink-lime/60"
                }`}
                type="button"
                onClick={() => {
                  setSize(item.key);
                  setErrors((current) => ({ ...current, size: "" }));
                }}
              >
                {item.label}
              </button>
            );
          })}
        </div>
        {errors.size ? (
          <p className="mt-2 text-sm text-danger">{errors.size}</p>
        ) : null}
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          isRequired
          autoComplete="given-name"
          errorMessage={errors.firstName}
          isInvalid={!!errors.firstName}
          label="First name"
          name="firstName"
          value={fields.firstName}
          onValueChange={(value) => setField("firstName", value)}
        />
        <Input
          isRequired
          autoComplete="family-name"
          errorMessage={errors.lastName}
          isInvalid={!!errors.lastName}
          label="Last name"
          name="lastName"
          value={fields.lastName}
          onValueChange={(value) => setField("lastName", value)}
        />
        <Input
          isRequired
          autoComplete="email"
          errorMessage={errors.email}
          isInvalid={!!errors.email}
          label="Email"
          name="email"
          type="email"
          value={fields.email}
          onValueChange={(value) => setField("email", value)}
        />
        <Input
          isRequired
          autoComplete="tel"
          description="10-digit US phone number"
          errorMessage={errors.phone}
          isInvalid={!!errors.phone}
          label="Phone"
          name="phone"
          type="tel"
          value={fields.phone}
          onValueChange={(value) => setField("phone", formatPhoneNumber(value))}
        />
      </div>

      <p className="text-sm text-default-500">{spotsLabel(count)}</p>

      <p
        className="rounded-xl border border-amber-400/40 bg-amber-400/10 px-4 py-3 text-sm leading-6 text-amber-200"
        role="note"
      >
        If you no-show or cancel, the hoodie is forfeited.
      </p>

      {error ? (
        <p
          className="rounded-xl border border-danger/40 bg-danger/10 px-4 py-3 text-danger"
          role="alert"
        >
          {error}
        </p>
      ) : null}

      <Button
        className="h-12 bg-dink-lime px-8 font-bold uppercase text-black hover:bg-dink-lime-dark sm:w-fit"
        isLoading={pending}
        radius="full"
        size="lg"
        type="submit"
      >
        Sign up to test
      </Button>

      <Modal
        backdrop="blur"
        classNames={{
          base: "bg-black border border-white/10",
          closeButton:
            "z-20 bg-black/60 text-white hover:bg-dink-lime hover:text-black",
          header: "text-white",
          body: "pb-6",
        }}
        isOpen={appModal}
        scrollBehavior="inside"
        size="3xl"
        onClose={() => setAppModal(false)}
      >
        <ModalContent>
          <ModalHeader className="flex flex-col gap-1 pr-12">
            <span className="font-display text-3xl uppercase">
              Download the app first
            </span>
            <span className="text-sm font-normal text-default-500">
              Sign up for the member app, then come back and finish your
              hoodie.
            </span>
          </ModalHeader>
          <ModalBody>
            <AppTesterForm
              initialFirstName={fields.firstName}
              initialLastName={fields.lastName}
              onSuccess={() => setAppSignedUp(true)}
            />
          </ModalBody>
        </ModalContent>
      </Modal>
    </form>
  );
}
