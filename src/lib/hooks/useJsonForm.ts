"use client";

import { useState } from "react";
import type { ZodType } from "zod";

export type FormFieldErrors<T extends string> = Partial<Record<T, string>>;

interface SubmitResponse<T extends string> {
  success?: boolean;
  message?: string;
  errors?: Partial<Record<T, string[]>>;
}

export function useJsonForm<TInput extends Record<string, string>>({
  endpoint,
  schema,
  initialValues,
  resetOnSuccess = true,
}: {
  endpoint: string;
  schema: ZodType<TInput>;
  initialValues: TInput;
  resetOnSuccess?: boolean;
}) {
  const [values, setValues] = useState<TInput>(initialValues);
  const [fieldErrors, setFieldErrors] = useState<
    FormFieldErrors<Extract<keyof TInput, string>>
  >({});
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const setField = (
    name: Extract<keyof TInput, string>,
    value: string
  ) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatusMessage(null);

    const parsed = schema.safeParse(values);
    if (!parsed.success) {
      const nextErrors: FormFieldErrors<Extract<keyof TInput, string>> = {};
      const flattened = parsed.error.flatten().fieldErrors as Partial<
        Record<Extract<keyof TInput, string>, string[]>
      >;
      for (const [key, messages] of Object.entries(flattened)) {
        if (messages && messages.length > 0) {
          nextErrors[key as Extract<keyof TInput, string>] = messages[0];
        }
      }
      setFieldErrors(nextErrors);
      if (typeof window !== "undefined") {
        const w = window as Window & {
          gtag?: (...args: unknown[]) => void;
        };
        if (typeof w.gtag === "function") {
          w.gtag("event", "conversion", {
            send_to: "AW-18591207420/y4J0CPTJy84dEPyf_aBF",
          });
        }
      }

      setStatusMessage({
        type: "error",
        text: "Please check the highlighted fields and try again.",
      });
      return;
    }

    setSubmitting(true);
    setFieldErrors({});

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const data = (await res.json()) as SubmitResponse<
        Extract<keyof TInput, string>
      >;

      if (!res.ok || !data.success) {
        if (data.errors) {
          const serverErrors: FormFieldErrors<Extract<keyof TInput, string>> =
            {};
          for (const [key, messages] of Object.entries(data.errors)) {
            if (messages && messages.length > 0) {
              serverErrors[key as Extract<keyof TInput, string>] = messages[0];
            }
          }
          setFieldErrors(serverErrors);
        }
        if (typeof window !== "undefined") {
        const w = window as Window & {
          gtag?: (...args: unknown[]) => void;
        };
        if (typeof w.gtag === "function") {
          w.gtag("event", "conversion", {
            send_to: "AW-18591207420/y4J0CPTJy84dEPyf_aBF",
          });
        }
      }

      setStatusMessage({
          type: "error",
          text:
            data.message ||
            "Unable to submit right now. Please try again or call the clinic.",
        });
        return;
      }

      if (typeof window !== "undefined") {
        const w = window as Window & {
          gtag?: (...args: unknown[]) => void;
        };
        if (typeof w.gtag === "function") {
          w.gtag("event", "conversion", {
            send_to: "AW-18591207420/y4J0CPTJy84dEPyf_aBF",
          });
        }
      }

      setStatusMessage({
        type: "success",
        text:
          data.message ||
          "Thank you! Your request has been submitted successfully.",
      });
      if (resetOnSuccess) {
        setValues(initialValues);
      }
    } catch {
      if (typeof window !== "undefined") {
        const w = window as Window & {
          gtag?: (...args: unknown[]) => void;
        };
        if (typeof w.gtag === "function") {
          w.gtag("event", "conversion", {
            send_to: "AW-18591207420/y4J0CPTJy84dEPyf_aBF",
          });
        }
      }

      setStatusMessage({
        type: "error",
        text: "Network error while submitting the form. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return {
    values,
    setField,
    fieldErrors,
    submitting,
    statusMessage,
    handleSubmit,
  };
}
