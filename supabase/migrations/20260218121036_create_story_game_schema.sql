/*
  # AI Interactive Story Game Schema

  ## Overview
  Complete database schema for an interactive story game with AI-generated content,
  player choices, relationship tracking, and save system.

  ## New Tables
  
  ### 1. `user_profiles`
  - `id` (uuid, primary key) - User identifier
  - `username` (text) - Player username
  - `created_at` (timestamptz) - Account creation date
  - `last_played` (timestamptz) - Last play session

  ### 2. `game_saves`
  - `id` (uuid, primary key) - Save slot identifier
  - `user_id` (uuid, foreign key) - References user_profiles
  - `save_slot` (integer) - Slot number (1-3)
  - `save_name` (text) - Custom save name
  - `genre` (text) - Story genre
  - `character_name` (text) - Player character name
  - `character_traits` (jsonb) - Character traits and attributes
  - `current_chapter` (integer) - Current chapter number
  - `story_state` (jsonb) - Current story state and variables
  - `created_at` (timestamptz) - Save creation date
  - `updated_at` (timestamptz) - Last save update

  ### 3. `story_chapters`
  - `id` (uuid, primary key) - Chapter identifier
  - `save_id` (uuid, foreign key) - References game_saves
  - `chapter_number` (integer) - Chapter sequence number
  - `title` (text) - Chapter title
  - `content` (text) - Story content
  - `scene_type` (text) - Type of scene (action, dialogue, exploration, etc.)
  - `location` (text) - Story location
  - `created_at` (timestamptz) - Chapter generation date

  ### 4. `player_choices`
  - `id` (uuid, primary key) - Choice identifier
  - `chapter_id` (uuid, foreign key) - References story_chapters
  - `choice_text` (text) - The choice made by player
  - `choice_index` (integer) - Index of choice selected
  - `consequences` (jsonb) - Effects on story and relationships
  - `created_at` (timestamptz) - Choice timestamp

  ### 5. `character_relationships`
  - `id` (uuid, primary key) - Relationship identifier
  - `save_id` (uuid, foreign key) - References game_saves
  - `character_name` (text) - NPC name
  - `relationship_level` (integer) - Relationship score (-100 to 100)
  - `relationship_type` (text) - Type (ally, rival, romantic, neutral)
  - `first_met_chapter` (integer) - Chapter where first met
  - `interactions` (integer) - Number of interactions
  - `updated_at` (timestamptz) - Last update

  ### 6. `achievements`
  - `id` (uuid, primary key) - Achievement identifier
  - `user_id` (uuid, foreign key) - References user_profiles
  - `achievement_key` (text) - Unique achievement identifier
  - `achievement_name` (text) - Display name
  - `achievement_description` (text) - Description
  - `unlocked_at` (timestamptz) - Unlock timestamp

  ## Security
  - Row Level Security (RLS) enabled on all tables
  - Users can only access their own data
  - Policies enforce authentication and ownership

  ## Important Notes
  - All timestamps use timestamptz for timezone support
  - JSONB used for flexible data storage (traits, story state, consequences)
  - Cascading deletes ensure data consistency
  - Indexes on frequently queried columns for performance
*/

-- Create user_profiles table
CREATE TABLE IF NOT EXISTS user_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  username text NOT NULL,
  created_at timestamptz DEFAULT now(),
  last_played timestamptz DEFAULT now()
);

-- Create game_saves table
CREATE TABLE IF NOT EXISTS game_saves (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES user_profiles(id) ON DELETE CASCADE,
  save_slot integer NOT NULL CHECK (save_slot BETWEEN 1 AND 3),
  save_name text NOT NULL DEFAULT 'New Story',
  genre text NOT NULL,
  character_name text NOT NULL,
  character_traits jsonb DEFAULT '{}',
  current_chapter integer DEFAULT 1,
  story_state jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(user_id, save_slot)
);

-- Create story_chapters table
CREATE TABLE IF NOT EXISTS story_chapters (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  save_id uuid REFERENCES game_saves(id) ON DELETE CASCADE,
  chapter_number integer NOT NULL,
  title text NOT NULL,
  content text NOT NULL,
  scene_type text DEFAULT 'general',
  location text DEFAULT 'unknown',
  created_at timestamptz DEFAULT now(),
  UNIQUE(save_id, chapter_number)
);

-- Create player_choices table
CREATE TABLE IF NOT EXISTS player_choices (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  chapter_id uuid REFERENCES story_chapters(id) ON DELETE CASCADE,
  choice_text text NOT NULL,
  choice_index integer NOT NULL,
  consequences jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now()
);

-- Create character_relationships table
CREATE TABLE IF NOT EXISTS character_relationships (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  save_id uuid REFERENCES game_saves(id) ON DELETE CASCADE,
  character_name text NOT NULL,
  relationship_level integer DEFAULT 0 CHECK (relationship_level BETWEEN -100 AND 100),
  relationship_type text DEFAULT 'neutral',
  first_met_chapter integer,
  interactions integer DEFAULT 0,
  updated_at timestamptz DEFAULT now(),
  UNIQUE(save_id, character_name)
);

-- Create achievements table
CREATE TABLE IF NOT EXISTS achievements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES user_profiles(id) ON DELETE CASCADE,
  achievement_key text NOT NULL,
  achievement_name text NOT NULL,
  achievement_description text NOT NULL,
  unlocked_at timestamptz DEFAULT now(),
  UNIQUE(user_id, achievement_key)
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_game_saves_user_id ON game_saves(user_id);
CREATE INDEX IF NOT EXISTS idx_story_chapters_save_id ON story_chapters(save_id);
CREATE INDEX IF NOT EXISTS idx_player_choices_chapter_id ON player_choices(chapter_id);
CREATE INDEX IF NOT EXISTS idx_character_relationships_save_id ON character_relationships(save_id);
CREATE INDEX IF NOT EXISTS idx_achievements_user_id ON achievements(user_id);

-- Enable Row Level Security
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE game_saves ENABLE ROW LEVEL SECURITY;
ALTER TABLE story_chapters ENABLE ROW LEVEL SECURITY;
ALTER TABLE player_choices ENABLE ROW LEVEL SECURITY;
ALTER TABLE character_relationships ENABLE ROW LEVEL SECURITY;
ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;

-- RLS Policies for user_profiles
CREATE POLICY "Users can view own profile"
  ON user_profiles FOR SELECT
  TO authenticated
  USING (id = auth.uid());

CREATE POLICY "Users can insert own profile"
  ON user_profiles FOR INSERT
  TO authenticated
  WITH CHECK (id = auth.uid());

CREATE POLICY "Users can update own profile"
  ON user_profiles FOR UPDATE
  TO authenticated
  USING (id = auth.uid())
  WITH CHECK (id = auth.uid());

-- RLS Policies for game_saves
CREATE POLICY "Users can view own saves"
  ON game_saves FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can create own saves"
  ON game_saves FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can update own saves"
  ON game_saves FOR UPDATE
  TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can delete own saves"
  ON game_saves FOR DELETE
  TO authenticated
  USING (user_id = auth.uid());

-- RLS Policies for story_chapters
CREATE POLICY "Users can view own story chapters"
  ON story_chapters FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM game_saves
      WHERE game_saves.id = story_chapters.save_id
      AND game_saves.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create story chapters for own saves"
  ON story_chapters FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM game_saves
      WHERE game_saves.id = story_chapters.save_id
      AND game_saves.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete own story chapters"
  ON story_chapters FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM game_saves
      WHERE game_saves.id = story_chapters.save_id
      AND game_saves.user_id = auth.uid()
    )
  );

-- RLS Policies for player_choices
CREATE POLICY "Users can view own choices"
  ON player_choices FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM story_chapters
      JOIN game_saves ON game_saves.id = story_chapters.save_id
      WHERE story_chapters.id = player_choices.chapter_id
      AND game_saves.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create choices for own chapters"
  ON player_choices FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM story_chapters
      JOIN game_saves ON game_saves.id = story_chapters.save_id
      WHERE story_chapters.id = player_choices.chapter_id
      AND game_saves.user_id = auth.uid()
    )
  );

-- RLS Policies for character_relationships
CREATE POLICY "Users can view own relationships"
  ON character_relationships FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM game_saves
      WHERE game_saves.id = character_relationships.save_id
      AND game_saves.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create relationships for own saves"
  ON character_relationships FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM game_saves
      WHERE game_saves.id = character_relationships.save_id
      AND game_saves.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update own relationships"
  ON character_relationships FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM game_saves
      WHERE game_saves.id = character_relationships.save_id
      AND game_saves.user_id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM game_saves
      WHERE game_saves.id = character_relationships.save_id
      AND game_saves.user_id = auth.uid()
    )
  );

-- RLS Policies for achievements
CREATE POLICY "Users can view own achievements"
  ON achievements FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can create own achievements"
  ON achievements FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for updated_at
CREATE TRIGGER update_game_saves_updated_at
  BEFORE UPDATE ON game_saves
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_character_relationships_updated_at
  BEFORE UPDATE ON character_relationships
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();