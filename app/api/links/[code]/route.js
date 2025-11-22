import { NextResponse } from "next/server";
import { deleteLink, findByCode } from "@/lib/db";

export async function DELETE(request, context) {
  const { code } = await context.params;

  // Check if exists
  const link = await findByCode(code);
  if (!link) {
    return NextResponse.json(
      { error: "Not found" },
      { status: 404 }
    );
  }

  // Delete
  await deleteLink(code);

  return NextResponse.json(
    { message: "Deleted" },
    { status: 200 }
  );
}
