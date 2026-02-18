import { useState } from 'react';
import { useGame } from './context/GameContext';
import { database } from './lib/database';
import WelcomeScreen from './components/WelcomeScreen';
import GenreSelection from './components/GenreSelection';
import CharacterCreation from './components/CharacterCreation';
import StoryDisplay from './components/StoryDisplay';
import type { Genre, CharacterTraits } from './types/game';

type GameState = 'welcome' | 'genre' | 'character' | 'story';

function App() {
  const { user, signIn, currentSave, setCurrentSave } = useGame();
  const [gameState, setGameState] = useState<GameState>('welcome');
  const [selectedGenre, setSelectedGenre] = useState<Genre | null>(null);

  const handleStart = async () => {
    if (!user) {
      await signIn();
    }
    setGameState('genre');
  };

  const handleGenreSelect = (genre: Genre) => {
    setSelectedGenre(genre);
    setGameState('character');
  };

  const handleCharacterCreate = async (name: string, traits: CharacterTraits) => {
    if (!user || !selectedGenre) return;

    try {
      const save = await database.createGameSave(
        user.id,
        1,
        `${name}'s ${selectedGenre} Adventure`,
        selectedGenre,
        name,
        traits
      );

      if (save) {
        setCurrentSave(save);
        setGameState('story');
      }
    } catch (error) {
      console.error('Error creating save:', error);
    }
  };

  const handleBack = () => {
    if (gameState === 'character') {
      setGameState('genre');
    } else if (gameState === 'genre') {
      setGameState('welcome');
    }
  };

  if (currentSave && gameState !== 'story') {
    setGameState('story');
  }

  switch (gameState) {
    case 'welcome':
      return <WelcomeScreen onStart={handleStart} />;
    case 'genre':
      return <GenreSelection onSelectGenre={handleGenreSelect} />;
    case 'character':
      return selectedGenre ? (
        <CharacterCreation
          genre={selectedGenre}
          onCreateCharacter={handleCharacterCreate}
          onBack={handleBack}
        />
      ) : null;
    case 'story':
      return <StoryDisplay />;
    default:
      return null;
  }
}

export default App;
