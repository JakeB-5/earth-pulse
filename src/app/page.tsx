import ApodHero from "@/components/ApodHero";
import EarthquakeList from "@/components/EarthquakeList";
import IssTracker from "@/components/IssTracker";
import EpicViewer from "@/components/EpicViewer";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-950">
      <header className="border-b border-gray-800 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-emerald-500" />
            <h1 className="text-xl font-bold tracking-tight">Earth Pulse</h1>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-sm text-gray-400">Live</span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 space-y-6">
        <ApodHero />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <EarthquakeList />
          <IssTracker />
          <EpicViewer />
        </div>
      </main>
    </div>
  );
}
