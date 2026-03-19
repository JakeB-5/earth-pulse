import { NextResponse } from "next/server";
import type { IssData } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const res = await fetch("https://api.open-notify.org/iss-now.json", {
      cache: "no-store",
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: "Failed to fetch ISS position" },
        { status: res.status }
      );
    }

    const data = await res.json();

    const iss: IssData = {
      latitude: parseFloat(data.iss_position.latitude),
      longitude: parseFloat(data.iss_position.longitude),
      timestamp: data.timestamp,
    };

    return NextResponse.json(iss);
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
