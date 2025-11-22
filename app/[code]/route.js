import { NextResponse } from "next/server";
import {
  findByCode,
  incrementClicks
} from "@/lib/db";

export async function GET(request, context) {
  const { code } = await context.params;

  // Lookup link
  const link = await findByCode(code);

  if (!link) {
    return NextResponse.json(
      { error: "Not found" },
      { status: 404 }
    );
  }

  // Increment click count
  await incrementClicks(code);

  // Redirect user
  return NextResponse.redirect(link.target_url, 302);
}
