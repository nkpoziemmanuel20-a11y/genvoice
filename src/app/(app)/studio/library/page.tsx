"use client";

import { Library, Video, Mic, Download, Calendar } from "lucide-react";

export default function LibraryPage() {
  const items = [
    {
      id: 1,
      type: "video",
      title: "My First Video",
      duration: "5:23",
      date: "2024-01-15",
      status: "completed",
    },
    {
      id: 2,
      type: "voice",
      title: "Product Description",
      duration: "0:45",
      date: "2024-01-14",
      status: "completed",
    },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
          <Library className="w-8 h-8 text-blue-400" />
          My Library
        </h1>
        <p className="text-gray-400">All your generated voices and videos</p>
      </div>

      {items.length === 0 ? (
        <div className="text-center py-12 bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl">
          <Library className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <p className="text-gray-400 mb-4">No creations yet</p>
          <p className="text-gray-500 text-sm">Start by generating a voice or creating a video</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-6 flex items-center justify-between hover:bg-white/10 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-lg ${item.type === "video" ? "bg-pink-600/20" : "bg-purple-600/20"}`}>
                  {item.type === "video" ? (
                    <Video className={`w-6 h-6 ${item.type === "video" ? "text-pink-400" : "text-purple-400"}`} />
                  ) : (
                    <Mic className="w-6 h-6 text-purple-400" />
                  )}
                </div>
                <div>
                  <h3 className="text-white font-semibold">{item.title}</h3>
                  <div className="flex items-center gap-4 text-sm text-gray-400 mt-1">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {item.date}
                    </span>
                    <span>{item.duration}</span>
                    <span className="px-2 py-1 bg-green-600/20 text-green-400 rounded text-xs">
                      {item.status}
                    </span>
                  </div>
                </div>
              </div>
              <button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg flex items-center gap-2">
                <Download className="w-4 h-4" />
                Download
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
