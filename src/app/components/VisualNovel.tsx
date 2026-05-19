import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, Save, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { Button } from './ui/button';
import { TitleScreen } from './TitleScreen';
import { storyData, type StoryNode, type Character } from './story-data';

export function VisualNovel() {
  const [gameStarted, setGameStarted] = useState(false);
  const [currentNode, setCurrentNode] = useState<string>('start');
  const [textIndex, setTextIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showChoices, setShowChoices] = useState(false);
  const [history, setHistory] = useState<string[]>(['start']);
  const [isMuted, setIsMuted] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  const node = storyData[currentNode];
  const currentDialog = node?.dialog[textIndex];
  const character = currentDialog?.character;

  // Text typing effect
  useEffect(() => {
    if (!gameStarted) return;

    if (!currentDialog) {
      setShowChoices(true);
      return;
    }

    setIsTyping(true);
    setDisplayedText('');
    let currentIndex = 0;
    const text = currentDialog.text;

    const interval = setInterval(() => {
      if (currentIndex < text.length) {
        setDisplayedText(text.slice(0, currentIndex + 1));
        currentIndex++;
      } else {
        setIsTyping(false);
        clearInterval(interval);
      }
    }, 30);

    return () => clearInterval(interval);
  }, [currentDialog]);
useEffect(() => {
  const handleKeyPress = (event: KeyboardEvent) => {
    // Ignore if menu is open
    if (showMenu) return;

    // Continue dialog with Spacebar
    if (event.code === 'Space') {
      event.preventDefault();

      // Don't continue if choices are showing
      if (showChoices) return;

      handleNext();
    }
  };

  window.addEventListener('keydown', handleKeyPress);

  return () => {
    window.removeEventListener('keydown', handleKeyPress);
  };
}, [showMenu, showChoices, isTyping, textIndex, currentNode]);
  const handleNext = () => {
    if (isTyping) {
      setDisplayedText(currentDialog.text);
      setIsTyping(false);
      return;
    }

    if (textIndex < node.dialog.length - 1) {
      setTextIndex(textIndex + 1);
      setShowChoices(false);
    } else {
      setShowChoices(true);
    }
  };

  const handleChoice = (nextNode: string) => {
    setHistory([...history, nextNode]);
    setCurrentNode(nextNode);
    setTextIndex(0);
    setShowChoices(false);
  };

  const handleSave = () => {
    const saveData = {
      currentNode,
      textIndex,
      history,
      timestamp: new Date().toISOString(),
    };
    localStorage.setItem('vn-save', JSON.stringify(saveData));
    alert('Spil gemt!');
  };

  const handleLoad = () => {
    const saved = localStorage.getItem('vn-save');
    if (saved) {
      const saveData = JSON.parse(saved);
      setCurrentNode(saveData.currentNode);
      setTextIndex(saveData.textIndex);
      setHistory(saveData.history);
      setShowChoices(false);
      setShowMenu(false);
    }
  };

  const handleRestart = () => {
    if (confirm('Er du sikker på at du vil starte forfra?')) {
      setCurrentNode('start');
      setTextIndex(0);
      setHistory(['start']);
      setShowChoices(false);
      setShowMenu(false);
    }
  };

  if (!gameStarted) {
    return <TitleScreen onStart={() => setGameStarted(true)} />;
  }

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Background */}
      <AnimatePresence mode="wait">
        <motion.div
          key={node.background}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        >
          <img
            src={node.background}
            alt="Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/30" />
        </motion.div>
      </AnimatePresence>

      {/* Character Sprite */}
      <AnimatePresence mode="wait">
        {character && (
          <motion.div
            key={character.name}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.4 }}
            className="absolute bottom-0 h-[90vh] pointer-events-none z-10"
          >
            <img
              src={character.image}
              alt={character.name}
              className="h-full w-auto object-contain drop-shadow-2xl"
              style={{
                filter: `drop-shadow(0 0 20px ${character.color}40)`,
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* UI Container */}
      <div className="absolute inset-0 flex flex-col pointer-events-none z-20">
        {/* Top Menu Bar */}
        <div className="p-4 flex justify-between items-center pointer-events-auto">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowMenu(!showMenu)}
            className="bg-black/50 hover:bg-black/70 text-white"
          >
            <Menu className="h-5 w-5" />
          </Button>

          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMuted(!isMuted)}
              className="bg-black/50 hover:bg-black/70 text-white"
            >
              {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Menu Overlay */}
        <AnimatePresence>
          {showMenu && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center pointer-events-auto z-50"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-neutral-900/80 backdrop-blur-sm p-8 rounded-2xl max-w-md w-full mx-4 border border-white/10 shadow-2xl"
              >
                <h2 className="text-2xl mb-6 text-white">Menu</h2>
                <div className="flex flex-col gap-2">
                  <Button
                    onClick={() => setShowMenu(false)}
                    className="w-full justify-start text-base py-6 bg-white/5 hover:bg-white/10 border-white/10"
                    variant="outline"
                  >
                    Fortsæt
                  </Button>
                  <Button
                    onClick={handleSave}
                    className="w-full justify-start text-base py-6 bg-white/5 hover:bg-white/10 border-white/10"
                    variant="outline"
                  >
                    <Save className="mr-2 h-5 w-5" />
                    Gem spil
                  </Button>
                  <Button
                    onClick={handleLoad}
                    className="w-full justify-start text-base py-6 bg-white/5 hover:bg-white/10 border-white/10"
                    variant="outline"
                  >
                    Indlæs spil
                  </Button>
                  <Button
                    onClick={handleRestart}
                    className="w-full justify-start text-base py-6 bg-white/5 hover:bg-white/10 border-white/10"
                    variant="outline"
                  >
                    <RotateCcw className="mr-2 h-5 w-5" />
                    Start forfra
                  </Button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Spacer */}
        <div className="flex-1" onClick={handleNext} />

        {/* Dialog Box */}
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="px-8 pb-8 pointer-events-auto max-w-4xl mx-auto"
        >
          <div className="bg-gradient-to-b from-black/90 to-black/95 backdrop-blur-md rounded-2xl shadow-2xl overflow-hidden border border-white/5">
            {/* Character Name Bar */}
            {character && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="px-6 py-3 border-b border-white/10"
                style={{
                  background: `linear-gradient(135deg, ${character.color}20, transparent)`,
                }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: character.color }}
                  />
                  <span
                    className="font-medium tracking-wide"
                    style={{ color: character.color }}
                  >
                    {character.name}
                  </span>
                </div>
              </motion.div>
            )}

            {/* Dialog Text */}
            <div className="p-6">
              <div
                className="text-white/95 text-lg leading-relaxed min-h-[6rem] cursor-pointer"
                onClick={handleNext}
              >
                {displayedText}
                {isTyping && (
                  <motion.span
                    animate={{ opacity: [1, 0] }}
                    transition={{ duration: 0.5, repeat: Infinity }}
                    className="inline-block ml-1 text-white/60"
                  >
                    ▼
                  </motion.span>
                )}
              </div>

              {/* Continue indicator */}
              {!showChoices && !isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-end mt-4"
                >
                  <motion.div
                    animate={{ y: [0, 3, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="text-white/40 text-sm flex items-center gap-2"
                  >
                    <span>Tryk for at fortsætte</span>
                    <span>▼</span>
                  </motion.div>
                </motion.div>
              )}
            </div>

            {/* Choices */}
            <AnimatePresence>
              {showChoices && node.choices && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className="px-6 pb-6 space-y-3"
                >
                  {node.choices.map((choice, index) => (
                    <motion.button
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      onClick={() => handleChoice(choice.next)}
                      className="group w-full text-left px-5 py-4 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 hover:border-white/20 transition-all text-white/90 hover:text-white relative overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 to-blue-500/0 group-hover:from-blue-500/10 group-hover:to-purple-500/10 transition-all" />
                      <div className="relative flex items-center gap-3">
                        <span className="text-white/40 group-hover:text-white/60 transition-colors">›</span>
                        <span>{choice.text}</span>
                      </div>
                    </motion.button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
