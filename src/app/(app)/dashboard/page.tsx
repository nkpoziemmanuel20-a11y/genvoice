"use client";

import Link from "next/link";
import { Mic, Video, Library, ArrowRight } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
        <p className="text-gray-400">Welcome to GenVoice - Create AI voices and videos</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <Link href="/studio/voice" className="bg-gradient-to-br from-purple-600 to-purple-700 p-6 rounded-xl hover:shadow-lg hover:shadow-purple-500/20 transition-all group">
          <Mic className="w-10 h-10 text-white mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">Generate Voice</h3>
          <p className="text-purple-100 mb-4">Create AI voice from text</p>
          <div className="flex items-center text-white group-hover:translate-x-2 transition-transform">
            Get Started <ArrowRight className="w-4 h-4 ml-2" />
          </div>
        </Link>

        <Link href="/studio/video" className="bg-gradient-to-br from-pink-600 to-pink-700 p-6 rounded-xl hover:shadow-lg hover:shadow-pink-500/20 transition-all group">
          <Video className="w-10 h-10 text-white mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">Create Video</h3>
          <p className="text-pink-100 mb-4">Generate up to 30 min video</p>
          <div className="flex items-center text-white group-hover:translate-x-2 transition-transform">
            Create Now <ArrowRight className="w-4 h-4 ml-2" />
          </div>
        </Link>

        <Link href="/studio/library" className="bg-gradient-to-br from-blue-600 to-blue-700 p-6 rounded-xl hover:shadow-lg hover:shadow-blue-500/20 transition-all group">
          <Library className="w-10 h-10 text-white mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">My Library</h3>
          <p className="text-blue-100 mb-4">View all creations</p>
          <div className="flex items-center text-white group-hover:translate-x-2 transition-transform">
            View All <ArrowRight className="w-4 h-4 ml-2" />
          </div>
        </Link>
      </div>

      <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-6">
        <h2 className="text-xl font-bold text-white mb-4">Quick Start</h2>
        <div className="space-y-3 text-gray-300">
          <p>1. Go to <strong className="text-white">Create Video</strong> to make a full video with AI voiceover</p>
          <p>2. Paste your script (can be long - up to 30 minutes of content)</p>
          <p>3. Select a voice and generate</p>
          <p>4. Download your MP4 when ready</p>
        </div>
      </div>
    </div>
  );
}
