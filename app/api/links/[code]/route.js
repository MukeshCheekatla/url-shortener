// app/[code]/route.js
import { redirect } from "next/navigation";
import {
  findByCode,
  incrementClicks,
} from "@/lib/db";

export async function GET(request, context) {
  const { code } = await context.params;


  const link = await findByCode(code);
  if (!link) {
    return new Response("Not found", { status: 404 });
  }

  await incrementClicks(code);
  return redirect(link.target_url);
}
