import { NextResponse } from "next/server";
import { z } from "zod";
import { contactSchema, saveMessage } from "@/lib/contact";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "The body must be valid JSON." }, { status: 400 });
  }

  const result = contactSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json(
      {
        error: "Some fields are not valid.",
        fields: z.flattenError(result.error).fieldErrors,
      },
      { status: 400 }
    );
  }

  const saved = await saveMessage(result.data);
  return NextResponse.json({ id: saved.id }, { status: 201 });
}