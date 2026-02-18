import { X, Heart, Sword, Users as UsersIcon, Minus } from 'lucide-react';
import { useGame } from '../context/GameContext';

interface RelationshipPanelProps {
  onClose: () => void;
}

export default function RelationshipPanel({ onClose }: RelationshipPanelProps) {
  const { relationships } = useGame();

  const getRelationshipColor = (level: number) => {
    if (level >= 50) return 'text-green-400';
    if (level >= 20) return 'text-blue-400';
    if (level >= -20) return 'text-gray-400';
    if (level >= -50) return 'text-orange-400';
    return 'text-red-400';
  };

  const getRelationshipIcon = (type: string) => {
    switch (type) {
      case 'romantic': return Heart;
      case 'rival': return Sword;
      case 'ally': return UsersIcon;
      default: return Minus;
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-slate-800 rounded-3xl p-8 max-w-2xl w-full max-h-[80vh] overflow-auto shadow-2xl animate-slide-up">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-white">Character Relationships</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-700 hover:bg-slate-600 transition-all"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {relationships.length === 0 ? (
          <p className="text-gray-400 text-center py-8">
            You haven't met any characters yet. Continue your story to build relationships!
          </p>
        ) : (
          <div className="space-y-4">
            {relationships.map((relationship) => {
              const Icon = getRelationshipIcon(relationship.relationship_type);
              const color = getRelationshipColor(relationship.relationship_level);

              return (
                <div
                  key={relationship.id}
                  className="bg-slate-700/50 rounded-2xl p-6 hover:bg-slate-700 transition-all"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="p-3 rounded-xl bg-slate-600">
                        <Icon className={`w-6 h-6 ${color}`} />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white">
                          {relationship.character_name}
                        </h3>
                        <p className="text-sm text-gray-400 capitalize">
                          {relationship.relationship_type}
                        </p>
                      </div>
                    </div>
                    <span className={`text-2xl font-bold ${color}`}>
                      {relationship.relationship_level > 0 ? '+' : ''}
                      {relationship.relationship_level}
                    </span>
                  </div>

                  <div className="mb-3">
                    <div className="h-2 bg-slate-600 rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all duration-500 ${
                          relationship.relationship_level >= 0
                            ? 'bg-gradient-to-r from-green-500 to-emerald-500'
                            : 'bg-gradient-to-r from-red-500 to-orange-500'
                        }`}
                        style={{
                          width: `${Math.abs(relationship.relationship_level)}%`,
                          marginLeft: relationship.relationship_level < 0 ? 'auto' : '0'
                        }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm text-gray-400">
                    <span>First met: Chapter {relationship.first_met_chapter}</span>
                    <span>{relationship.interactions} interactions</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
