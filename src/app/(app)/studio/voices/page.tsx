"use client";

import { Users, Plus } from "lucide-react";

export default function VoicesPage() {
  const voices = [
    { id: 1, name: "Default Voice", type: "built-in", language: "English" },
    { id: 2, name: "Alex (Male)", type: "built-in", language: "English" },
    { id: 3, name: "Sarah (Female)", type: "built-in", language: "English" },
  ];

  return (
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
            <Users className="w-8 h-8 text-cyan-400" />
            Voices
          </h1>
          <p className="text-gray-400">Manage your voice library</p>
        </div>
        <button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Add Voice
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {voices.map((voice) => (
          <div
            key={voice.id}
            className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-6"
          >
            <h3 className="text-white font-semibold mb-2">{voice.name}</h3>
            <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
              <span className="px-2 py-1 bg-cyan-600/20 text-cyan-400 rounded text-xs">
                {voice.type}
              </span>
              <span>{voice.language}</span>
            </div>
            <button className="w-full bg-white/5 hover:bg-white/10 text-white py-2 rounded-lg transition-colors">
              Use Voice
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
