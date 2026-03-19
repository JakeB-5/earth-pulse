"use client";

import { useQuery } from "@tanstack/react-query";
import { Satellite } from "lucide-react";
import type { IssData } from "@/lib/types";

export default function IssTracker() {
  const { data, isLoading, isError } = useQuery<IssData>({
    queryKey: ["iss"],
    queryFn: async () => {
      const res = await fetch("/api/iss");
      if (!res.ok) throw new Error("Failed to fetch ISS position");
      return res.json();
    },
    refetchInterval: 10 * 1000,
  });

  return (
    <div className="rounded-2xl bg-gray-900 border border-gray-800 p-6 flex flex-col h-full">
      <div className="flex items-center gap-2 mb-4">
        <Satellite className="w-5 h-5 text-violet-400" />
        <h3 className="text-lg font-semibold text-white">ISS Tracker</h3>
      </div>

      {isError ? (
        <div className="flex-1 flex items-center justify-center">
          <p className="text-gray-500 text-sm">Failed to load ISS position</p>
        </div>
      ) : isLoading || !data ? (
        <div className="flex-1 flex flex-col items-center justify-center gap-4 animate-pulse">
          <div className="w-20 h-20 rounded-full bg-gray-800" />
          <div className="h-4 w-32 bg-gray-800 rounded" />
          <div className="h-4 w-24 bg-gray-800 rounded" />
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center gap-4">
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-violet-500/20 to-blue-500/20 border border-violet-500/30 flex items-center justify-center">
              <Satellite className="w-10 h-10 text-violet-400 animate-pulse" />
            </div>
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-gray-900 animate-pulse" />
          </div>
          <div className="text-center space-y-1">
            <div className="flex items-center gap-4 text-sm">
              <div>
                <span className="text-gray-500">LAT</span>
                <p className="text-white font-mono text-lg">
                  {data.latitude.toFixed(4)}°
                </p>
              </div>
              <div className="w-px h-8 bg-gray-700" />
              <div>
                <span className="text-gray-500">LNG</span>
                <p className="text-white font-mono text-lg">
                  {data.longitude.toFixed(4)}°
                </p>
              </div>
            </div>
            <p className="text-xs text-gray-500">
              Live position · updates every 10s
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
