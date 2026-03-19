import { NextResponse } from "next/server";
import type { EpicData } from "@/lib/types";

export async function GET() {
  const apiKey = process.env.NASA_API_KEY || "DEMO_KEY";

  try {
    const res = await fetch(
      `https://epic.gsfc.nasa.gov/api/natural?api_key=${apiKey}`,
      { next: { revalidate: 7200 } }
    );

    if (!res.ok) {
      return NextResponse.json(
        { error: "Failed to fetch EPIC data" },
        { status: res.status }
      );
    }

    const entries = await res.json();

    if (!entries || entries.length === 0) {
      return NextResponse.json(
        { error: "No EPIC data available" },
        { status: 404 }
      );
    }

    const latest = entries[0];
    const date = latest.date.split(" ")[0];
    const [year, month, day] = date.split("-");

    const imageUrl = `https://epic.gsfc.nasa.gov/archive/natural/${year}/${month}/${day}/jpg/${latest.image}.jpg`;

    const epic: EpicData = {
      image_url: imageUrl,
      caption: latest.caption,
      date: latest.date,
      centroid_coordinates: latest.centroid_coordinates,
    };

    return NextResponse.json(epic);
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
