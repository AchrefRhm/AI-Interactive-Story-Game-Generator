import { BookOpen, Play, Info } from 'lucide-react';
import { useState } from 'react';

interface WelcomeScreenProps {
  onStart: () => void;
}

export default function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  const [showAbout, setShowAbout] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative z-10 text-center max-w-4xl w-full animate-fade-in">
        <div className="mb-8 inline-block">
          <div className="p-6 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 shadow-2xl animate-scale-in">
            <BookOpen className="w-20 h-20 text-white" />
          </div>
        </div>

        <h1 className="text-7xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 text-transparent bg-clip-text animate-slide-down">
          StoryForge
        </h1>

        <p className="text-2xl md:text-3xl text-gray-300 mb-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          AI Interactive Story Game Generator
        </p>

        <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '0.3s' }}>
          Embark on epic adventures where your choices shape the narrative.
          Create your character, build relationships, and forge your destiny.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <button
            onClick={onStart}
            className="group relative px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl font-bold text-xl text-white shadow-2xl hover:shadow-cyan-500/50 hover:scale-105 transition-all duration-300 flex items-center gap-3"
          >
            <Play className="w-6 h-6" />
            Start Your Adventure
            <div className="absolute inset-0 rounded-2xl bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
          </button>

          <button
            onClick={() => setShowAbout(!showAbout)}
            className="px-8 py-4 bg-slate-800 rounded-2xl font-bold text-xl text-white hover:bg-slate-700 transition-all duration-300 flex items-center gap-3"
          >
            <Info className="w-6 h-6" />
            About
          </button>
        </div>

        {showAbout && (
          <div className="mt-12 p-8 bg-slate-800/80 backdrop-blur-sm rounded-3xl text-left max-w-2xl mx-auto animate-scale-in">
            <h3 className="text-2xl font-bold mb-4 text-cyan-400">Features</h3>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start gap-2">
                <span className="text-cyan-400 mt-1">•</span>
                <span><strong>Multiple Genres:</strong> Choose from Fantasy, Sci-Fi, Mystery, Horror, Romance, and Adventure</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-400 mt-1">•</span>
                <span><strong>Dynamic Stories:</strong> AI-powered narrative generation adapts to your choices</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-400 mt-1">•</span>
                <span><strong>Character Relationships:</strong> Build meaningful connections with NPCs</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-400 mt-1">•</span>
                <span><strong>Progress Tracking:</strong> Save your adventure and return anytime</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-400 mt-1">•</span>
                <span><strong>Achievements:</strong> Unlock special achievements as you play</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-400 mt-1">•</span>
                <span><strong>Beautiful Interface:</strong> Immersive design with smooth animations</span>
              </li>
            </ul>

            <div className="mt-6 pt-6 border-t border-slate-700">
              <p className="text-sm text-gray-400 text-center">
                Created by <span className="text-cyan-400 font-bold">Achref Rhouma</span>
              </p>
            </div>
          </div>
        )}

        <div className="mt-16 text-sm text-gray-500 animate-fade-in" style={{ animationDelay: '0.6s' }}>
          <p>Created with passion using React, TypeScript, and Supabase</p>
        </div>
      </div>
    </div>
  );
}
