import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { supabase } from '../lib/supabase';
import { database } from '../lib/database';
import type { GameSave, CharacterRelationship, Achievement, Genre, CharacterTraits } from '../types/game';

interface GameContextType {
  user: any;
  currentSave: GameSave | null;
  relationships: CharacterRelationship[];
  achievements: Achievement[];
  soundEnabled: boolean;
  isLoading: boolean;
  setCurrentSave: (save: GameSave | null) => void;
  refreshRelationships: () => Promise<void>;
  refreshAchievements: () => Promise<void>;
  toggleSound: () => void;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export function GameProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<any>(null);
  const [currentSave, setCurrentSave] = useState<GameSave | null>(null);
  const [relationships, setRelationships] = useState<CharacterRelationship[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setIsLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      (async () => {
        setUser(session?.user ?? null);
      })();
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (user) {
      refreshAchievements();
    }
  }, [user]);

  useEffect(() => {
    if (currentSave) {
      refreshRelationships();
    }
  }, [currentSave]);

  const refreshRelationships = async () => {
    if (!currentSave) return;
    try {
      const data = await database.getRelationships(currentSave.id);
      setRelationships(data);
    } catch (error) {
      console.error('Error fetching relationships:', error);
    }
  };

  const refreshAchievements = async () => {
    if (!user) return;
    try {
      const data = await database.getAchievements(user.id);
      setAchievements(data);
    } catch (error) {
      console.error('Error fetching achievements:', error);
    }
  };

  const toggleSound = () => {
    setSoundEnabled(!soundEnabled);
  };

  const signIn = async () => {
    const demoUserId = 'demo-user-' + Math.random().toString(36).substring(7);
    await database.createOrGetUser(demoUserId, 'Demo Player');
    setUser({ id: demoUserId });
  };

  const signOut = async () => {
    setUser(null);
    setCurrentSave(null);
    setRelationships([]);
    setAchievements([]);
  };

  return (
    <GameContext.Provider
      value={{
        user,
        currentSave,
        relationships,
        achievements,
        soundEnabled,
        isLoading,
        setCurrentSave,
        refreshRelationships,
        refreshAchievements,
        toggleSound,
        signIn,
        signOut
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
}
