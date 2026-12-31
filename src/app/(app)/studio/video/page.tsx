"use client";

import { useState } from "react";
import { Video, Upload, Loader2, FileVideo } from "lucide-react";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function VideoStudioPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    script: "",
    aspectRatio: "16:9",
  });

  const estimateDuration = () => {
    const words = formData.script.trim().split(/\s+/).filter(w => w).length;
    const minutes = Math.ceil((words / 150) * 60);
    return minutes > 0 ? `${minutes} min estimated` : "";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title.trim() || !formData.script.trim()) {
      toast.error("Please fill in title and script");
      return;
    }

    const words = formData.script.trim().split(/\s+/).filter(w => w).length;
    const estimatedMinutes = (words / 150);
    
    if (estimatedMinutes > 30) {
      toast.error("Script exceeds 30 minutes. Please shorten it.");
      return;
    }

    setLoading(true);

    try {
      // Simulate job creation
      await new Promise((resolve) => setTimeout(resolve, 1500));
      toast.success("Video generation started!");
      router.push("/studio/library");
    } catch (error) {
      toast.error("Failed to create video");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
          <Video className="w-8 h-8 text-pink-400" />
          Create Video (Up to 30 Minutes)
        </h1>
        <p className="text-gray-400">Turn your script into a full video with AI voiceover</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-6">
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Video Title
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Enter video title..."
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Script <span className="text-gray-500">({estimateDuration()})</span>
            </label>
            <textarea
              value={formData.script}
              onChange={(e) => setFormData({ ...formData, script: e.target.value })}
              placeholder="Paste your full script here... (up to 30 minutes of content)"
              className="w-full h-80 px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500 resize-none"
            />
            <p className="text-xs text-gray-500 mt-2">
              {formData.script.trim().split(/\s+/).filter(w => w).length} words
            </p>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Aspect Ratio
            </label>
            <div className="grid grid-cols-4 gap-3">
              {["16:9", "9:16", "1:1", "4:3"].map((ratio) => (
                <button
                  key={ratio}
                  type="button"
                  onClick={() => setFormData({ ...formData, aspectRatio: ratio })}
                  className={`px-4 py-2 rounded-lg border transition-colors ${
                    formData.aspectRatio === ratio
                      ? "bg-pink-600 border-pink-600 text-white"
                      : "bg-white/5 border-white/10 text-gray-300 hover:bg-white/10"
                  }`}
                >
                  {ratio}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Voice
            </label>
            <select className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-pink-500">
              <option value="default">Default AI Voice</option>
              <option value="male">Male Voice</option>
              <option value="female">Female Voice</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-white py-4 rounded-lg font-semibold text-lg flex items-center justify-center gap-2 transition-all"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Creating Video...
            </>
          ) : (
            <>
              <FileVideo className="w-5 h-5" />
              Generate Video (Up to 30 Minutes)
            </>
          )}
        </button>
      </form>
    </div>
  );
}
