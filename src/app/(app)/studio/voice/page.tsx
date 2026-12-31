"use client";

import { useState } from "react";
import { Mic, Play, Download, Loader2 } from "lucide-react";
import { toast } from "react-hot-toast";

export default function VoiceStudioPage() {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [audioUrl, setAudioUrl] = useState("");

  const handleGenerate = async () => {
    if (!text.trim()) {
      toast.error("Please enter some text");
      return;
    }

    setLoading(true);
    setAudioUrl("");

    try {
      // Simulate voice generation for now
      await new Promise((resolve) => setTimeout(resolve, 2000));
      toast.success("Voice generated successfully!");
      // In production, this would call the TTS API
    } catch (error) {
      toast.error("Failed to generate voice");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
          <Mic className="w-8 h-8 text-purple-400" />
          Generate Voice
        </h1>
        <p className="text-gray-400">Convert text to natural AI speech</p>
      </div>

      <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-6 mb-6">
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Enter your text
        </label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type or paste your script here..."
          className="w-full h-48 px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
        />
        <div className="mt-4 flex justify-between items-center">
          <p className="text-sm text-gray-400">{text.length} characters</p>
          <button
            onClick={handleGenerate}
            disabled={loading || !text.trim()}
            className="bg-purple-600 hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-2 rounded-lg font-semibold flex items-center gap-2 transition-colors"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Mic className="w-4 h-4" />
                Generate Voice
              </>
            )}
          </button>
        </div>
      </div>

      {audioUrl && (
        <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Generated Audio</h3>
          <audio src={audioUrl} controls className="w-full mb-4" />
          <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center gap-2">
            <Download className="w-4 h-4" />
            Download MP3
          </button>
        </div>
      )}
    </div>
  );
}
