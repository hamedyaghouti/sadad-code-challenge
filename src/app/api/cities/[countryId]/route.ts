import { NextResponse } from "next/server";
import { cities } from "./cities";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ countryId: string }> }
) {
  const { countryId } = await params;

  if (!cities[countryId]) {
    return NextResponse.json({ error: "Country not found" }, { status: 404 });
  }

  return NextResponse.json({ data: cities[countryId] });
}
