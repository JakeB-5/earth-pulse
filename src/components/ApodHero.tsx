"use client";

import { useQuery } from "@tanstack/react-query";
import { Camera } from "lucide-react";
import type { ApodData } from "@/lib/types";

export default function ApodHero() {
  const { data, isLoading, isError } = useQuery<ApodData>({
    queryKey: ["apod"],
    queryFn: async () => {
      const res = await fetch("/api/apod");
      if (!res.ok) throw new Error("Failed to fetch APOD");
      return res.json();
    },
  });

  if (isError) {
    return (
      <div className="relative w-full h-[420px] rounded-2xl bg-gray-900 border border-gray-800 overflow-hidden flex items-center justify-center">
        <p className="text-gray-500">Failed to load Astronomy Picture of the Day</p>
      </div>
    );
  }

  if (isLoading || !data) {
    return (
      <div className="relative w-full h-[420px] rounded-2xl bg-gray-900 border border-gray-800 overflow-hidden animate-pulse">
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8 space-y-3">
          <div className="h-4 w-24 bg-gray-800 rounded" />
          <div className="h-8 w-96 bg-gray-800 rounded" />
          <div className="h-4 w-full max-w-2xl bg-gray-800 rounded" />
          <div className="h-4 w-3/4 max-w-xl bg-gray-800 rounded" />
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[420px] rounded-2xl bg-gray-900 border border-gray-800 overflow-hidden group">
      {data.media_type === "image" ? (
        <img
          src={data.url}
          alt={data.title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      ) : (
        <iframe
          src={data.url}
          title={data.title}
          className="absolute inset-0 w-full h-full"
          allowFullScreen
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/50 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-8">
        <div className="flex items-center gap-2 text-sm text-blue-400 mb-2">
          <Camera className="w-4 h-4" />
          <span>Astronomy Picture of the Day</span>
          <span className="text-gray-500 ml-2">{data.date}</span>
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
          {data.title}
        </h2>
        <p className="text-gray-300 text-sm md:text-base line-clamp-2 max-w-3xl">
          {data.explanation}
        </p>
        {data.copyright && (
          <p className="text-gray-500 text-xs mt-2">&copy; {data.copyright}</p>
        )}
      </div>
    </div>
  );
}
