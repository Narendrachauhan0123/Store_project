import { NextResponse } from "next/server";

export function GET() {
  const response = new NextResponse(JSON.stringify({ status: "ok" }));
  response.headers.set("Content-Type", "application/json");
  return response;
}
