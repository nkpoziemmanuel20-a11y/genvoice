import Link from "next/link";
import { Mic, Video, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <nav className="border-b border-white/10 bg-black/20 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-white">GenVoice</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/login" className="text-gray-300 hover:text-white px-3 py-2">
                Login
              </Link>
              <Link href="/register" className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            AI Voice & Video
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
              Generator
            </span>
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
            Generate realistic AI voices and create full videos up to 30 minutes long with just a script.
            Everything you need in one place.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link href="/register" className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-lg text-lg font-semibold flex items-center justify-center gap-2">
              Start Creating Free
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/login" className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-lg text-lg font-semibold backdrop-blur-lg">
              Sign In
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-8 text-left">
              <Mic className="w-12 h-12 text-purple-400 mb-4" />
              <h3 className="text-2xl font-bold text-white mb-3">AI Voice Generation</h3>
              <p className="text-gray-300 mb-4">
                Create natural-sounding AI voices. Generate speech from any text with multiple voice options.
              </p>
              <ul className="text-gray-400 space-y-2">
                <li>• Multiple AI voices</li>
                <li>• Natural-sounding speech</li>
                <li>• Instant generation</li>
              </ul>
            </div>

            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-8 text-left">
              <Video className="w-12 h-12 text-pink-400 mb-4" />
              <h3 className="text-2xl font-bold text-white mb-3">Video Creation up to 30 Min</h3>
              <p className="text-gray-300 mb-4">
                Turn your script into a complete video with AI voiceover. Download as MP4 up to 30 minutes.
              </p>
              <ul className="text-gray-400 space-y-2">
                <li>• Up to 30 minutes long</li>
                <li>• Auto voiceover sync</li>
                <li>• Download as MP4</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
