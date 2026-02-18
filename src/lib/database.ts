import { supabase } from './supabase';
import type {
  UserProfile,
  GameSave,
  StoryChapter,
  PlayerChoice,
  CharacterRelationship,
  Achievement,
  CharacterTraits,
  StoryState,
  ChoiceConsequences
} from '../types/game';

export const database = {
  async createOrGetUser(userId: string, username: string): Promise<UserProfile | null> {
    const { data: existing } = await supabase
      .from('user_profiles')
      .select('*')
      .eq('id', userId)
      .maybeSingle();

    if (existing) {
      await supabase
        .from('user_profiles')
        .update({ last_played: new Date().toISOString() })
        .eq('id', userId);
      return existing;
    }

    const { data, error } = await supabase
      .from('user_profiles')
      .insert({ id: userId, username })
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async createGameSave(
    userId: string,
    saveSlot: number,
    saveName: string,
    genre: string,
    characterName: string,
    characterTraits: CharacterTraits
  ): Promise<GameSave | null> {
    const { data, error } = await supabase
      .from('game_saves')
      .insert({
        user_id: userId,
        save_slot: saveSlot,
        save_name: saveName,
        genre,
        character_name: characterName,
        character_traits: characterTraits,
        current_chapter: 1,
        story_state: {}
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async getGameSaves(userId: string): Promise<GameSave[]> {
    const { data, error } = await supabase
      .from('game_saves')
      .select('*')
      .eq('user_id', userId)
      .order('updated_at', { ascending: false });

    if (error) throw error;
    return data || [];
  },

  async updateGameSave(
    saveId: string,
    updates: Partial<GameSave>
  ): Promise<GameSave | null> {
    const { data, error } = await supabase
      .from('game_saves')
      .update(updates)
      .eq('id', saveId)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async deleteGameSave(saveId: string): Promise<void> {
    const { error } = await supabase
      .from('game_saves')
      .delete()
      .eq('id', saveId);

    if (error) throw error;
  },

  async createStoryChapter(
    saveId: string,
    chapterNumber: number,
    title: string,
    content: string,
    sceneType: string,
    location: string
  ): Promise<StoryChapter | null> {
    const { data, error } = await supabase
      .from('story_chapters')
      .insert({
        save_id: saveId,
        chapter_number: chapterNumber,
        title,
        content,
        scene_type: sceneType,
        location
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async getStoryChapters(saveId: string): Promise<StoryChapter[]> {
    const { data, error } = await supabase
      .from('story_chapters')
      .select('*')
      .eq('save_id', saveId)
      .order('chapter_number', { ascending: true });

    if (error) throw error;
    return data || [];
  },

  async createPlayerChoice(
    chapterId: string,
    choiceText: string,
    choiceIndex: number,
    consequences: ChoiceConsequences
  ): Promise<PlayerChoice | null> {
    const { data, error } = await supabase
      .from('player_choices')
      .insert({
        chapter_id: chapterId,
        choice_text: choiceText,
        choice_index: choiceIndex,
        consequences
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async getPlayerChoices(chapterId: string): Promise<PlayerChoice[]> {
    const { data, error } = await supabase
      .from('player_choices')
      .select('*')
      .eq('chapter_id', chapterId)
      .order('created_at', { ascending: true });

    if (error) throw error;
    return data || [];
  },

  async createOrUpdateRelationship(
    saveId: string,
    characterName: string,
    levelChange: number,
    relationshipType: string,
    chapterNumber: number
  ): Promise<CharacterRelationship | null> {
    const { data: existing } = await supabase
      .from('character_relationships')
      .select('*')
      .eq('save_id', saveId)
      .eq('character_name', characterName)
      .maybeSingle();

    if (existing) {
      const newLevel = Math.max(-100, Math.min(100, existing.relationship_level + levelChange));
      const { data, error } = await supabase
        .from('character_relationships')
        .update({
          relationship_level: newLevel,
          relationship_type: relationshipType,
          interactions: existing.interactions + 1
        })
        .eq('id', existing.id)
        .select()
        .single();

      if (error) throw error;
      return data;
    } else {
      const { data, error } = await supabase
        .from('character_relationships')
        .insert({
          save_id: saveId,
          character_name: characterName,
          relationship_level: levelChange,
          relationship_type: relationshipType,
          first_met_chapter: chapterNumber,
          interactions: 1
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    }
  },

  async getRelationships(saveId: string): Promise<CharacterRelationship[]> {
    const { data, error } = await supabase
      .from('character_relationships')
      .select('*')
      .eq('save_id', saveId)
      .order('relationship_level', { ascending: false });

    if (error) throw error;
    return data || [];
  },

  async unlockAchievement(
    userId: string,
    achievementKey: string,
    achievementName: string,
    achievementDescription: string
  ): Promise<Achievement | null> {
    const { data: existing } = await supabase
      .from('achievements')
      .select('*')
      .eq('user_id', userId)
      .eq('achievement_key', achievementKey)
      .maybeSingle();

    if (existing) return existing;

    const { data, error } = await supabase
      .from('achievements')
      .insert({
        user_id: userId,
        achievement_key: achievementKey,
        achievement_name: achievementName,
        achievement_description: achievementDescription
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async getAchievements(userId: string): Promise<Achievement[]> {
    const { data, error } = await supabase
      .from('achievements')
      .select('*')
      .eq('user_id', userId)
      .order('unlocked_at', { ascending: false });

    if (error) throw error;
    return data || [];
  }
};
