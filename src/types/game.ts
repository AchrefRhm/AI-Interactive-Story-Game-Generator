export interface UserProfile {
  id: string;
  username: string;
  created_at: string;
  last_played: string;
}

export interface GameSave {
  id: string;
  user_id: string;
  save_slot: number;
  save_name: string;
  genre: string;
  character_name: string;
  character_traits: CharacterTraits;
  current_chapter: number;
  story_state: StoryState;
  created_at: string;
  updated_at: string;
}

export interface CharacterTraits {
  class?: string;
  personality?: string[];
  skills?: string[];
  background?: string;
}

export interface StoryState {
  mainQuestProgress?: number;
  sideQuestsCompleted?: string[];
  visitedLocations?: string[];
  inventory?: string[];
  flags?: Record<string, boolean>;
  variables?: Record<string, number>;
}

export interface StoryChapter {
  id: string;
  save_id: string;
  chapter_number: number;
  title: string;
  content: string;
  scene_type: string;
  location: string;
  created_at: string;
}

export interface PlayerChoice {
  id: string;
  chapter_id: string;
  choice_text: string;
  choice_index: number;
  consequences: ChoiceConsequences;
  created_at: string;
}

export interface ChoiceConsequences {
  relationshipChanges?: Record<string, number>;
  storyFlags?: Record<string, boolean>;
  itemsGained?: string[];
  itemsLost?: string[];
}

export interface CharacterRelationship {
  id: string;
  save_id: string;
  character_name: string;
  relationship_level: number;
  relationship_type: 'ally' | 'rival' | 'romantic' | 'neutral';
  first_met_chapter: number;
  interactions: number;
  updated_at: string;
}

export interface Achievement {
  id: string;
  user_id: string;
  achievement_key: string;
  achievement_name: string;
  achievement_description: string;
  unlocked_at: string;
}

export type Genre = 'fantasy' | 'sci-fi' | 'mystery' | 'horror' | 'romance' | 'adventure';

export interface StoryChoice {
  text: string;
  consequences: ChoiceConsequences;
}
