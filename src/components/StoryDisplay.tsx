import { useState, useEffect } from 'react';
import { BookOpen, Users, Trophy, Save, Menu, X } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { database } from '../lib/database';
import { StoryEngine } from '../lib/storyEngine';
import type { StoryChoice } from '../types/game';
import RelationshipPanel from './RelationshipPanel';
import AchievementPanel from './AchievementPanel';
import SavePanel from './SavePanel';

export default function StoryDisplay() {
  const { currentSave, setCurrentSave, refreshRelationships, refreshAchievements } = useGame();
  const [storyEngine, setStoryEngine] = useState<StoryEngine | null>(null);
  const [currentChapter, setCurrentChapter] = useState<any>(null);
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showChoices, setShowChoices] = useState(false);
  const [choices, setChoices] = useState<StoryChoice[]>([]);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [showPanel, setShowPanel] = useState<'relationships' | 'achievements' | 'save' | null>(null);
  const [showMenu, setShowMenu] = useState(false);

  useEffect(() => {
    if (currentSave) {
      const engine = new StoryEngine(
        currentSave.genre as any,
        currentSave.character_name,
        currentSave.character_traits,
        currentSave.story_state,
        currentSave.current_chapter
      );
      setStoryEngine(engine);
      loadCurrentChapter(engine);
    }
  }, [currentSave]);

  const loadCurrentChapter = async (engine: StoryEngine) => {
    if (!currentSave) return;

    const chapters = await database.getStoryChapters(currentSave.id);
    const chapter = chapters.find(c => c.chapter_number === currentSave.current_chapter);

    if (chapter) {
      setCurrentChapter(chapter);
      setChoices([]);
      typewriterEffect(chapter.content);
    } else {
      generateNewChapter(engine);
    }
  };

  const generateNewChapter = async (engine: StoryEngine, choiceIndex?: number) => {
    if (!currentSave) return;

    const chapterData = engine.generateChapter(choiceIndex);

    const newChapter = await database.createStoryChapter(
      currentSave.id,
      currentSave.current_chapter,
      chapterData.title,
      chapterData.content,
      chapterData.sceneType,
      chapterData.location
    );

    if (newChapter) {
      setCurrentChapter(newChapter);
      setChoices(chapterData.choices);
      typewriterEffect(chapterData.content);

      if (currentSave.current_chapter === 1) {
        await database.unlockAchievement(
          currentSave.user_id,
          'first_chapter',
          'Story Begins',
          'Started your first adventure'
        );
        refreshAchievements();
      }
    }
  };

  const typewriterEffect = (text: string) => {
    setIsTyping(true);
    setShowChoices(false);
    setDisplayedText('');

    let index = 0;
    const speed = 20;

    const interval = setInterval(() => {
      if (index < text.length) {
        setDisplayedText(text.slice(0, index + 1));
        index++;
      } else {
        clearInterval(interval);
        setIsTyping(false);
        setShowChoices(true);
      }
    }, speed);

    return () => clearInterval(interval);
  };

  const handleChoice = async (choiceIndex: number) => {
    if (!currentSave || !storyEngine || !currentChapter || selectedChoice !== null) return;

    setSelectedChoice(choiceIndex);
    const choice = choices[choiceIndex];

    await database.createPlayerChoice(
      currentChapter.id,
      choice.text,
      choiceIndex,
      choice.consequences
    );

    if (choice.consequences.relationshipChanges) {
      for (const [characterName, change] of Object.entries(choice.consequences.relationshipChanges)) {
        await database.createOrUpdateRelationship(
          currentSave.id,
          characterName,
          change,
          'neutral',
          currentSave.current_chapter
        );
      }
      refreshRelationships();
    }

    const updatedSave = await database.updateGameSave(currentSave.id, {
      current_chapter: currentSave.current_chapter + 1,
      story_state: {
        ...currentSave.story_state,
        ...choice.consequences.storyFlags
      }
    });

    if (updatedSave) {
      setCurrentSave(updatedSave);

      setTimeout(() => {
        setSelectedChoice(null);
        const newEngine = new StoryEngine(
          updatedSave.genre as any,
          updatedSave.character_name,
          updatedSave.character_traits,
          updatedSave.story_state,
          updatedSave.current_chapter
        );
        setStoryEngine(newEngine);
        generateNewChapter(newEngine, choiceIndex);
      }, 1500);
    }
  };

  const skipTyping = () => {
    if (currentChapter) {
      setDisplayedText(currentChapter.content);
      setIsTyping(false);
      setShowChoices(true);
    }
  };

  if (!currentSave || !currentChapter) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading your adventure...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <div className="max-w-4xl mx-auto p-4 md:p-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-cyan-400" />
            <div>
              <h1 className="text-2xl font-bold">{currentSave.character_name}</h1>
              <p className="text-sm text-gray-400">Chapter {currentSave.current_chapter}</p>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setShowPanel(showPanel === 'relationships' ? null : 'relationships')}
              className="p-3 rounded-xl bg-slate-800 hover:bg-slate-700 transition-all"
              title="Relationships"
            >
              <Users className="w-5 h-5" />
            </button>
            <button
              onClick={() => setShowPanel(showPanel === 'achievements' ? null : 'achievements')}
              className="p-3 rounded-xl bg-slate-800 hover:bg-slate-700 transition-all"
              title="Achievements"
            >
              <Trophy className="w-5 h-5" />
            </button>
            <button
              onClick={() => setShowPanel(showPanel === 'save' ? null : 'save')}
              className="p-3 rounded-xl bg-slate-800 hover:bg-slate-700 transition-all"
              title="Save Game"
            >
              <Save className="w-5 h-5" />
            </button>
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="p-3 rounded-xl bg-slate-800 hover:bg-slate-700 transition-all md:hidden"
            >
              {showMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {showPanel === 'relationships' && <RelationshipPanel onClose={() => setShowPanel(null)} />}
        {showPanel === 'achievements' && <AchievementPanel onClose={() => setShowPanel(null)} />}
        {showPanel === 'save' && <SavePanel onClose={() => setShowPanel(null)} />}

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-3xl p-8 shadow-2xl mb-8 min-h-[400px]">
          <h2 className="text-3xl font-bold mb-6 text-cyan-400">{currentChapter.title}</h2>

          <div
            className="text-lg leading-relaxed text-gray-300 mb-8 whitespace-pre-wrap"
            onClick={isTyping ? skipTyping : undefined}
          >
            {displayedText}
            {isTyping && <span className="inline-block w-2 h-6 bg-cyan-400 ml-1 animate-pulse" />}
          </div>

          {isTyping && (
            <p className="text-sm text-gray-500 italic text-center">Click to skip...</p>
          )}

          {showChoices && !isTyping && (
            <div className="space-y-4 animate-fade-in">
              <p className="text-cyan-400 font-semibold mb-4">What will you do?</p>
              {choices.map((choice, index) => (
                <button
                  key={index}
                  onClick={() => handleChoice(index)}
                  disabled={selectedChoice !== null}
                  className={`w-full text-left p-4 rounded-xl transition-all duration-300 ${
                    selectedChoice === index
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg scale-105'
                      : selectedChoice !== null
                      ? 'bg-slate-700/50 text-gray-500 cursor-not-allowed'
                      : 'bg-slate-700 hover:bg-slate-600 hover:shadow-lg hover:scale-102'
                  }`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <span className="text-cyan-400 font-bold mr-2">{index + 1}.</span>
                  {choice.text}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex justify-center">
          <div className="text-sm text-gray-500">
            Location: <span className="text-cyan-400">{currentChapter.location}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
