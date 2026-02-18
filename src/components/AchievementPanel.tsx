import { X, Trophy, Star, Award, Crown, Zap } from 'lucide-react';
import { useGame } from '../context/GameContext';

interface AchievementPanelProps {
  onClose: () => void;
}

const achievementIcons: Record<string, any> = {
  first_chapter: Star,
  story_master: Trophy,
  relationship_expert: Award,
  choice_maker: Crown,
  explorer: Zap
};

export default function AchievementPanel({ onClose }: AchievementPanelProps) {
  const { achievements } = useGame();

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-slate-800 rounded-3xl p-8 max-w-2xl w-full max-h-[80vh] overflow-auto shadow-2xl animate-slide-up">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-white">Achievements</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-700 hover:bg-slate-600 transition-all"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {achievements.length === 0 ? (
          <p className="text-gray-400 text-center py-8">
            No achievements yet. Keep playing to unlock them!
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {achievements.map((achievement) => {
              const Icon = achievementIcons[achievement.achievement_key] || Trophy;

              return (
                <div
                  key={achievement.id}
                  className="bg-gradient-to-br from-slate-700 to-slate-800 rounded-2xl p-6 hover:shadow-lg hover:scale-105 transition-all animate-fade-in"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-yellow-500 to-amber-600">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-white mb-1">
                        {achievement.achievement_name}
                      </h3>
                      <p className="text-sm text-gray-400 mb-2">
                        {achievement.achievement_description}
                      </p>
                      <p className="text-xs text-gray-500">
                        Unlocked: {new Date(achievement.unlocked_at).toLocaleDateString()}
                      </p>
                    </div>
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
