"use server";

import { z } from "zod";
import { getDb, isDbConfigured } from "@/lib/mongodb";

const messageSchema = z.object({
  name: z.string().trim().min(1, "Please tell me your name.").max(100),
  email: z.email("That email doesn't look right.").max(200),
  message: z
    .string()
    .trim()
    .min(10, "A little more detail, please (10+ characters).")
    .max(5000),
});

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<"name" | "email" | "message", string>>;
};

export async function sendMessage(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Honeypot: real people never fill this hidden field.
  if (formData.get("company")) {
    return { status: "success", message: "Thanks — message received." };
  }

  const parsed = messageSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message"),
  });

  if (!parsed.success) {
    const fieldErrors: ContactState["fieldErrors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof NonNullable<ContactState["fieldErrors"]>;
      fieldErrors[key] ??= issue.message;
    }
    return { status: "error", fieldErrors };
  }

  if (!isDbConfigured()) {
    console.warn("[contact] MONGODB_URI not set — message not stored:", parsed.data);
    return {
      status: "error",
      message: "The contact form isn't connected yet. Please email me directly.",
    };
  }

  try {
    const db = await getDb();
    await db.collection("messages").insertOne({
      ...parsed.data,
      createdAt: new Date(),
    });
    return { status: "success", message: "Thanks — I'll get back to you soon." };
  } catch (err) {
    console.error("[contact] failed to save message", err);
    return {
      status: "error",
      message: "Something went wrong on my side. Please try again or email me.",
    };
  }
}
