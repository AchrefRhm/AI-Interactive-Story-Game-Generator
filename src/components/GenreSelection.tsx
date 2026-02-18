import { Book, Rocket, Search, Ghost, Heart, Compass } from 'lucide-react';
import type { Genre } from '../types/game';

interface GenreSelectionProps {
  onSelectGenre: (genre: Genre) => void;
}

const genres = [
  {
    id: 'fantasy' as Genre,
    name: 'Fantasy',
    icon: Book,
    description: 'Magical realms, ancient prophecies, and epic quests',
    color: 'from-purple-500 to-pink-500'
  },
  {
    id: 'sci-fi' as Genre,
    name: 'Sci-Fi',
    icon: Rocket,
    description: 'Space exploration, alien encounters, and future tech',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: 'mystery' as Genre,
    name: 'Mystery',
    icon: Search,
    description: 'Crime solving, hidden clues, and dark secrets',
    color: 'from-gray-600 to-gray-800'
  },
  {
    id: 'horror' as Genre,
    name: 'Horror',
    icon: Ghost,
    description: 'Supernatural terrors, haunted places, and survival',
    color: 'from-red-600 to-black'
  },
  {
    id: 'romance' as Genre,
    name: 'Romance',
    icon: Heart,
    description: 'Love stories, emotional journeys, and relationships',
    color: 'from-rose-400 to-pink-600'
  },
  {
    id: 'adventure' as Genre,
    name: 'Adventure',
    icon: Compass,
    description: 'Treasure hunts, exploration, and daring escapades',
    color: 'from-amber-500 to-orange-600'
  }
];

export default function GenreSelection({ onSelectGenre }: GenreSelectionProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <div className="max-w-6xl w-full">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text">
            Choose Your Adventure
          </h1>
          <p className="text-xl text-gray-300">
            Select a genre to begin your interactive story
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {genres.map((genre, index) => {
            const Icon = genre.icon;
            return (
              <button
                key={genre.id}
                onClick={() => onSelectGenre(genre.id)}
                className="group relative overflow-hidden rounded-2xl bg-slate-800 p-8 transition-all duration-300 hover:scale-105 hover:shadow-2xl animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${genre.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`} />

                <div className="relative z-10">
                  <div className={`inline-block p-4 rounded-xl bg-gradient-to-br ${genre.color} mb-4`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-2">{genre.name}</h3>
                  <p className="text-gray-400">{genre.description}</p>
                </div>

                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-50 transition-opacity duration-300" />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
