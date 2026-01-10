import { NextResponse } from "next/server";
import { mockBusinesses } from "@/lib/mock-data";
import type { Business } from "@/lib/types";

export async function GET(
  request: Request,
  { params }: { params: { slug: string } }
) {
  const { slug } = params;
  const business = mockBusinesses.find((b) => b.slug === slug);

  if (!business) {
    return new NextResponse(JSON.stringify({ message: "Business not found" }), {
      status: 404,
      headers: { "Content-Type": "application/json" },
    });
  }

  return NextResponse.json(business);
}
