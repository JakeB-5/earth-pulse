import { NextResponse } from "next/server";
import type { ApodData } from "@/lib/types";

export async function GET() {
  const apiKey = process.env.NASA_API_KEY || "DEMO_KEY";

  try {
    const res = await fetch(
      `https://api.nasa.gov/planetary/apod?api_key=${apiKey}`,
      { next: { revalidate: 3600 } }
    );

    if (!res.ok) {
      return NextResponse.json(
        { error: "Failed to fetch APOD data" },
        { status: res.status }
      );
    }

    const data = await res.json();

    const apod: ApodData = {
      date: data.date,
      title: data.title,
      explanation: data.explanation,
      url: data.url,
      hdurl: data.hdurl,
      media_type: data.media_type,
      copyright: data.copyright,
    };

    return NextResponse.json(apod);
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
