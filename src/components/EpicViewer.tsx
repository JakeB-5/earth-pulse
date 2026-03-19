"use client";

import { useQuery } from "@tanstack/react-query";
import { Globe } from "lucide-react";
import type { EpicData } from "@/lib/types";

export default function EpicViewer() {
  const { data, isLoading, isError } = useQuery<EpicData>({
    queryKey: ["epic"],
    queryFn: async () => {
      const res = await fetch("/api/epic");
      if (!res.ok) throw new Error("Failed to fetch EPIC data");
      return res.json();
    },
  });

  return (
    <div className="rounded-2xl bg-gray-900 border border-gray-800 p-6 flex flex-col h-full">
      <div className="flex items-center gap-2 mb-4">
        <Globe className="w-5 h-5 text-emerald-400" />
        <h3 className="text-lg font-semibold text-white">Earth View</h3>
      </div>

      {isError ? (
        <div className="flex-1 flex items-center justify-center">
          <p className="text-gray-500 text-sm">Failed to load Earth image</p>
        </div>
      ) : isLoading || !data ? (
        <div className="flex-1 flex flex-col gap-3 animate-pulse">
          <div className="w-full aspect-square rounded-xl bg-gray-800" />
          <div className="h-3.5 bg-gray-800 rounded w-3/4" />
          <div className="h-3 bg-gray-800 rounded w-1/2" />
        </div>
      ) : (
        <div className="flex-1 flex flex-col gap-3">
          <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-gray-800">
            <img
              src={data.image_url}
              alt={data.caption}
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div>
            <p className="text-sm text-gray-300 line-clamp-2">{data.caption}</p>
            <p className="text-xs text-gray-500 mt-1">{data.date}</p>
          </div>
        </div>
      )}
    </div>
  );
}
