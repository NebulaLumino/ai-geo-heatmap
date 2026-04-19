"use client";

import { useState } from "react";

export default function GeoHeatmapPage() {
  const [dataset, setDataset] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const generate = async () => {
    if (!dataset.trim()) return;
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dataset }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-4xl">🗺️</span>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Geographic Heatmap Generator
            </h1>
          </div>
          <p className="text-gray-400 text-sm">
            Upload or paste your dataset — AI generates interactive heatmap config, regional insights, and data point clusters.
          </p>
        </div>

        {/* Input */}
        <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6 mb-8">
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Dataset (CSV, JSON, or natural language description)
          </label>
          <textarea
            className="w-full h-40 bg-gray-900/80 border border-gray-600 rounded-xl p-4 text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none font-mono"
            placeholder={`Example:\nCity,Lat,Lng,Value\nNew York,40.7128,-74.0060,95\nLos Angeles,34.0522,-118.2437,88\nChicago,41.8781,-87.6298,72\n...`}
            value={dataset}
            onChange={(e) => setDataset(e.target.value)}
          />
          <button
            onClick={generate}
            disabled={loading}
            className="mt-4 px-6 py-3 bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-all duration-200 flex items-center gap-2"
          >
            {loading ? (
              <>
                <span className="animate-spin">⏳</span> Generating Heatmap Config...
              </>
            ) : (
              <>🚀 Generate Heatmap</>
            )}
          </button>
          {error && (
            <p className="mt-3 text-red-400 text-sm">⚠️ {error}</p>
          )}
        </div>

        {/* Results */}
        {result && (
          <div className="space-y-6">
            {/* Summary */}
            {result.summary && (
              <div className="bg-blue-950/40 border border-blue-800/50 rounded-2xl p-6">
                <h2 className="text-lg font-semibold text-blue-300 mb-2">📊 Summary</h2>
                <p className="text-gray-300 text-sm leading-relaxed">{result.summary}</p>
              </div>
            )}

            {/* Heatmap Config */}
            {result.heatmapConfig && (
              <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6">
                <h2 className="text-lg font-semibold text-blue-300 mb-4">🗺️ Heatmap Configuration</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-900/60 rounded-xl p-4">
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Center</p>
                    <p className="text-sm font-mono text-cyan-400">
                      [{result.heatmapConfig.center?.join(", ")}]
                    </p>
                  </div>
                  <div className="bg-gray-900/60 rounded-xl p-4">
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Zoom</p>
                    <p className="text-sm font-mono text-cyan-400">{result.heatmapConfig.zoom}</p>
                  </div>
                  <div className="bg-gray-900/60 rounded-xl p-4">
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Radius (px)</p>
                    <p className="text-sm font-mono text-cyan-400">{result.heatmapConfig.radiusPixels}</p>
                  </div>
                  <div className="bg-gray-900/60 rounded-xl p-4">
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Intensity Range</p>
                    <p className="text-sm font-mono text-cyan-400">
                      [{result.heatmapConfig.intensityRange?.join(", ")}]
                    </p>
                  </div>
                </div>
                {result.heatmapConfig.colorScale && (
                  <div className="mt-4">
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-2">Color Scale</p>
                    <div className="flex gap-1">
                      {result.heatmapConfig.colorScale.map((c: string, i: number) => (
                        <div
                          key={i}
                          className="flex-1 h-8 rounded-lg flex items-center justify-center text-xs font-mono"
                          style={{ backgroundColor: c }}
                        >
                          {c}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Insights */}
            {result.insights && (
              <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6">
                <h2 className="text-lg font-semibold text-blue-300 mb-4">💡 Key Insights</h2>
                <ul className="space-y-2">
                  {result.insights.map((insight: string, i: number) => (
                    <li key={i} className="flex gap-3 text-sm text-gray-300">
                      <span className="text-blue-400 mt-0.5">▸</span>
                      <span>{insight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Regional Breakdown */}
            {result.regions && (
              <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6">
                <h2 className="text-lg font-semibold text-blue-300 mb-4">🌍 Regional Breakdown</h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-gray-500 border-b border-gray-700">
                        <th className="text-left py-2 px-3">Region</th>
                        <th className="text-right py-2 px-3">Count</th>
                        <th className="text-right py-2 px-3">Avg Intensity</th>
                        <th className="text-left py-2 px-3">Top Locations</th>
                      </tr>
                    </thead>
                    <tbody>
                      {result.regions.map((r: any, i: number) => (
                        <tr key={i} className="border-b border-gray-800 hover:bg-gray-700/30">
                          <td className="py-2 px-3 text-gray-200 font-medium">{r.name}</td>
                          <td className="py-2 px-3 text-right text-cyan-400 font-mono">{r.count}</td>
                          <td className="py-2 px-3 text-right text-cyan-400 font-mono">{r.avgIntensity}</td>
                          <td className="py-2 px-3 text-gray-400 text-xs">{r.topLocations?.join(", ")}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Raw Data Points */}
            {result.dataPoints && (
              <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6">
                <h2 className="text-lg font-semibold text-blue-300 mb-4">
                  📍 Data Points ({result.dataPoints.length})
                </h2>
                <div className="overflow-x-auto max-h-80 overflow-y-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-gray-500 border-b border-gray-700 sticky top-0 bg-gray-800">
                        <th className="text-left py-2 px-3">Label</th>
                        <th className="text-right py-2 px-3">Lat</th>
                        <th className="text-right py-2 px-3">Lng</th>
                        <th className="text-right py-2 px-3">Weight</th>
                      </tr>
                    </thead>
                    <tbody>
                      {result.dataPoints.map((p: any, i: number) => (
                        <tr key={i} className="border-b border-gray-800 hover:bg-gray-700/30">
                          <td className="py-2 px-3 text-gray-200">{p.label}</td>
                          <td className="py-2 px-3 text-right text-cyan-400 font-mono">{p.lat}</td>
                          <td className="py-2 px-3 text-right text-cyan-400 font-mono">{p.lng}</td>
                          <td className="py-2 px-3 text-right text-cyan-400 font-mono">{p.weight}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
