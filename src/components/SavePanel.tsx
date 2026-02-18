import { useState } from 'react';
import { X, Save, Trash2, Plus } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { database } from '../lib/database';

interface SavePanelProps {
  onClose: () => void;
}

export default function SavePanel({ onClose }: SavePanelProps) {
  const { user, currentSave, setCurrentSave } = useGame();
  const [saves, setSaves] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useState(() => {
    loadSaves();
  });

  const loadSaves = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const data = await database.getGameSaves(user.id);
      setSaves(data);
    } catch (error) {
      console.error('Error loading saves:', error);
    }
    setLoading(false);
  };

  const handleLoadSave = (save: any) => {
    setCurrentSave(save);
    onClose();
  };

  const handleDeleteSave = async (saveId: string) => {
    if (!confirm('Are you sure you want to delete this save?')) return;

    try {
      await database.deleteGameSave(saveId);
      if (currentSave?.id === saveId) {
        setCurrentSave(null);
      }
      loadSaves();
    } catch (error) {
      console.error('Error deleting save:', error);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-slate-800 rounded-3xl p-8 max-w-2xl w-full max-h-[80vh] overflow-auto shadow-2xl animate-slide-up">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-white">Saved Games</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-700 hover:bg-slate-600 transition-all"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {loading ? (
          <p className="text-gray-400 text-center py-8">Loading saves...</p>
        ) : saves.length === 0 ? (
          <p className="text-gray-400 text-center py-8">
            No saved games found. Your progress is auto-saved!
          </p>
        ) : (
          <div className="space-y-4">
            {saves.map((save) => (
              <div
                key={save.id}
                className={`bg-slate-700/50 rounded-2xl p-6 hover:bg-slate-700 transition-all ${
                  currentSave?.id === save.id ? 'ring-2 ring-cyan-500' : ''
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-1">
                      {save.save_name}
                    </h3>
                    <p className="text-sm text-gray-400">
                      {save.character_name} • {save.genre} • Chapter {save.current_chapter}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      Last played: {new Date(save.updated_at).toLocaleString()}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    {currentSave?.id !== save.id && (
                      <button
                        onClick={() => handleLoadSave(save)}
                        className="p-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 transition-all"
                        title="Load Save"
                      >
                        <Save className="w-5 h-5" />
                      </button>
                    )}
                    <button
                      onClick={() => handleDeleteSave(save.id)}
                      className="p-2 rounded-xl bg-red-600 hover:bg-red-500 transition-all"
                      title="Delete Save"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-400">
            Your current progress is automatically saved
          </p>
        </div>
      </div>
    </div>
  );
}
