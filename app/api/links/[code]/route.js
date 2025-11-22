import { NextResponse } from "next/server";
import { findByCode, deleteLink } from "@/lib/db";

export async function GET(request, context) {
  const { code } = await context.params;

  const link = await findByCode(code);
  if (!link) {
    return NextResponse.json(
      { error: "Not found" },
      { status: 404 }
    );
  }

  return NextResponse.json(link, { status: 200 });
}

export async function DELETE(request, context) {
  const { code } = await context.params;

  const link = await findByCode(code);
  if (!link) {
    return NextResponse.json(
      { error: "Not found" },
      { status: 404 }
    );
  }

  await deleteLink(code);

  return NextResponse.json(
    { message: "Deleted" },
    { status: 200 }
  );
}
