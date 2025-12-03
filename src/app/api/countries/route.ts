import { NextResponse } from "next/server";
import { countries } from "./countries";

export async function GET() {
  return NextResponse.json({ data: countries });
}
