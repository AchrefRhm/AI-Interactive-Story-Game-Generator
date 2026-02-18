import { useState } from 'react';
import { User, Sparkles, Sword, Book as BookIcon, Heart, Zap } from 'lucide-react';
import type { Genre, CharacterTraits } from '../types/game';

interface CharacterCreationProps {
  genre: Genre;
  onCreateCharacter: (name: string, traits: CharacterTraits) => void;
  onBack: () => void;
}

const characterClasses = {
  fantasy: ['Warrior', 'Mage', 'Rogue', 'Cleric', 'Ranger'],
  'sci-fi': ['Pilot', 'Engineer', 'Scientist', 'Soldier', 'Diplomat'],
  mystery: ['Detective', 'Journalist', 'Professor', 'Private Eye', 'Forensic Expert'],
  horror: ['Investigator', 'Medium', 'Survivor', 'Occultist', 'Skeptic'],
  romance: ['Artist', 'Writer', 'Musician', 'Chef', 'Entrepreneur'],
  adventure: ['Explorer', 'Archaeologist', 'Treasure Hunter', 'Guide', 'Daredevil']
};

const personalities = [
  { id: 'brave', name: 'Brave', icon: Sword },
  { id: 'wise', name: 'Wise', icon: BookIcon },
  { id: 'charming', name: 'Charming', icon: Heart },
  { id: 'clever', name: 'Clever', icon: Sparkles },
  { id: 'determined', name: 'Determined', icon: Zap }
];

export default function CharacterCreation({ genre, onCreateCharacter, onBack }: CharacterCreationProps) {
  const [name, setName] = useState('');
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedPersonalities, setSelectedPersonalities] = useState<string[]>([]);

  const togglePersonality = (personality: string) => {
    if (selectedPersonalities.includes(personality)) {
      setSelectedPersonalities(selectedPersonalities.filter(p => p !== personality));
    } else if (selectedPersonalities.length < 3) {
      setSelectedPersonalities([...selectedPersonalities, personality]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && selectedClass && selectedPersonalities.length > 0) {
      onCreateCharacter(name, {
        class: selectedClass,
        personality: selectedPersonalities,
        background: `A ${selectedPersonalities.join(', ')} ${selectedClass.toLowerCase()}`
      });
    }
  };

  const classes = characterClasses[genre];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-slate-800/50 backdrop-blur-sm rounded-3xl p-8 shadow-2xl animate-fade-in">
        <div className="text-center mb-8">
          <div className="inline-block p-4 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 mb-4">
            <User className="w-12 h-12 text-white" />
          </div>
          <h2 className="text-4xl font-bold text-white mb-2">Create Your Character</h2>
          <p className="text-gray-400">Shape your hero's destiny</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Character Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all"
              placeholder="Enter your character's name..."
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-3">
              Choose Your Class
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {classes.map((cls) => (
                <button
                  key={cls}
                  type="button"
                  onClick={() => setSelectedClass(cls)}
                  className={`px-4 py-3 rounded-xl font-medium transition-all ${
                    selectedClass === cls
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg scale-105'
                      : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
                  }`}
                >
                  {cls}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-3">
              Personality Traits (Choose up to 3)
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {personalities.map((personality) => {
                const Icon = personality.icon;
                const isSelected = selectedPersonalities.includes(personality.id);
                return (
                  <button
                    key={personality.id}
                    type="button"
                    onClick={() => togglePersonality(personality.id)}
                    className={`flex items-center gap-2 px-4 py-3 rounded-xl font-medium transition-all ${
                      isSelected
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg'
                        : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
                    }`}
                    disabled={!isSelected && selectedPersonalities.length >= 3}
                  >
                    <Icon className="w-4 h-4" />
                    {personality.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={onBack}
              className="flex-1 px-6 py-3 bg-slate-700 text-white rounded-xl font-medium hover:bg-slate-600 transition-all"
            >
              Back
            </button>
            <button
              type="submit"
              disabled={!name || !selectedClass || selectedPersonalities.length === 0}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-medium hover:shadow-lg hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              Begin Adventure
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
