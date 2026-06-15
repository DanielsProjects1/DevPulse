"use client";
import { useState } from "react";
import TrendingRepos from "@/components/TrendingRepos";
import CVEs from "@/components/CVEs";
import NpmReleases from "@/components/NpmReleases";
import DevNews from "@/components/DevNews";
import MavenReleases from "@/components/MavenReleases";

const STACKS = ["React", "Java", "Python", "Rust"];

export default function Home() {
  const [stack, setStack] = useState("React");

  return (
    <div className="min-h-screen bg-gray-950 p-8">
      
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-white text-3xl font-bold mb-1">DevPulse</h1>
        <p className="text-gray-400 text-sm">Live intelligence for your tech stack</p>
      </div>

      {/* Stack selector */}
      <div className="flex gap-2 mb-8">
        {STACKS.map((s) => (
          <button
            key={s}
            onClick={() => setStack(s)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              stack === s
                ? "bg-blue-600 text-white"
                : "bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Card grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
          <h2 className="text-white font-semibold mb-4">🔥 Trending on GitHub</h2>
          <TrendingRepos stack={stack} />
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
          <h2 className="text-white font-semibold mb-4">🛡️ Recent CVEs</h2>
          <CVEs stack={stack} />
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
            <h2 className="text-white font-semibold mb-4">📦 NPM Packages</h2>
            <NpmReleases stack={stack} />
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
            <h2 className="text-white font-semibold mb-4">📰 Developer News</h2>
            <DevNews />
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
            <h2 className="text-white font-semibold mb-4">☕ Maven Packages</h2>
            <MavenReleases stack={stack} />
          </div>
      </div>
    </div>
  );
}
