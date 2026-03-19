"use client";

import { useQuery } from "@tanstack/react-query";
import { Activity } from "lucide-react";
import type { EarthquakeData } from "@/lib/types";

function getMagnitudeColor(mag: number): string {
  if (mag >= 6) return "bg-red-500";
  if (mag >= 5) return "bg-orange-500";
  if (mag >= 4) return "bg-yellow-500";
  return "bg-green-500";
}

function getMagnitudeTextColor(mag: number): string {
  if (mag >= 6) return "text-red-400";
  if (mag >= 5) return "text-orange-400";
  if (mag >= 4) return "text-yellow-400";
  return "text-green-400";
}

function timeAgo(timestamp: number): string {
  const seconds = Math.floor((Date.now() - timestamp) / 1000);
  if (seconds < 60) return `${seconds}s ago`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export default function EarthquakeList() {
  const { data, isLoading, isError } = useQuery<EarthquakeData>({
    queryKey: ["earthquakes"],
    queryFn: async () => {
      const res = await fetch("/api/earthquakes");
      if (!res.ok) throw new Error("Failed to fetch earthquakes");
      return res.json();
    },
    refetchInterval: 5 * 60 * 1000,
  });

  return (
    <div className="rounded-2xl bg-gray-900 border border-gray-800 p-6 flex flex-col h-full">
      <div className="flex items-center gap-2 mb-4">
        <Activity className="w-5 h-5 text-orange-400" />
        <h3 className="text-lg font-semibold text-white">
          Recent Earthquakes
        </h3>
      </div>

      {isError ? (
        <div className="flex-1 flex items-center justify-center">
          <p className="text-gray-500 text-sm">Failed to load earthquake data</p>
        </div>
      ) : isLoading ? (
        <div className="space-y-3 flex-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="animate-pulse flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gray-800" />
              <div className="flex-1 space-y-1.5">
                <div className="h-3.5 bg-gray-800 rounded w-3/4" />
                <div className="h-3 bg-gray-800 rounded w-1/2" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-2 flex-1 overflow-y-auto custom-scrollbar">
          {data?.features
            .sort((a, b) => b.properties.time - a.properties.time)
            .slice(0, 10)
            .map((quake) => (
              <div
                key={quake.id}
                className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-800/50 transition-colors"
              >
                <div
                  className={`w-10 h-10 rounded-lg ${getMagnitudeColor(quake.properties.mag ?? 0)} bg-opacity-20 flex items-center justify-center`}
                >
                  <span
                    className={`text-sm font-bold ${getMagnitudeTextColor(quake.properties.mag ?? 0)}`}
                  >
                    {(quake.properties.mag ?? 0).toFixed(1)}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-200 truncate">
                    {quake.properties.place}
                  </p>
                  <p className="text-xs text-gray-500">
                    {timeAgo(quake.properties.time)}
                  </p>
                </div>
              </div>
            ))}
        </div>
      )}
    </div>
  );
}
