import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';

interface QuestionScreenProps {
  onYesClick: () => void;
}

const playfulPhrases = [
  "Think again! 🤔",
  "Are you sure? 🍛",
  "Biryani is amazing! 🔥",
  "Really? 😢",
  "Come on... 🥺",
  "Don't be like that! 💔",
  "Reconsider! 🙏",
  "Pretty please? 🥹",
  "You know you want to! 😏",
  "Last chance! ⚡",
  "Biryani time! 🍛",
  "Say yes! 💕"
];

export default function QuestionScreen({ onYesClick }: QuestionScreenProps) {
  const [noButtonText, setNoButtonText] = useState("No 🙃");
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [isNoButtonMoving, setIsNoButtonMoving] = useState(false);
  const [showTransition, setShowTransition] = useState(false);
  const noButtonRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const moveNoButton = () => {
    if (!containerRef.current || !noButtonRef.current) return;

    const container = containerRef.current.getBoundingClientRect();
    const button = noButtonRef.current.getBoundingClientRect();

    // Calculate safe boundaries
    const maxX = container.width - button.width - 40;
    const maxY = container.height - button.height - 40;

    // Generate random position
    const newX = Math.random() * maxX;
    const newY = Math.random() * maxY;

    setNoButtonPosition({ x: newX, y: newY });
    setIsNoButtonMoving(true);

    // Change text to a random playful phrase
    const randomPhrase = playfulPhrases[Math.floor(Math.random() * playfulPhrases.length)];
    setNoButtonText(randomPhrase);
  };

  const handleYesClick = () => {
    setShowTransition(true);
    // Delay transition to show message
    setTimeout(() => {
      onYesClick();
    }, 1500);
  };

  useEffect(() => {
    // Initialize no button position after mount
    if (containerRef.current && noButtonRef.current && !isNoButtonMoving) {
      setNoButtonPosition({
        x: 0,
        y: 0
      });
    }
  }, []);

  return (
    <div 
      ref={containerRef}
      className="relative w-full max-w-4xl h-[600px] flex items-center justify-center overflow-hidden"
    >
      <div className={`text-center space-y-12 z-10 transition-all duration-1000 ${
        showTransition ? 'opacity-0 scale-90' : 'opacity-100 scale-100'
      }`}>
        <div className="space-y-4">
          <h1 className="text-5xl md:text-7xl font-bold text-amber-900 leading-tight px-4">
            🍛 Biryani Date 🍛
          </h1>
          <p className="text-3xl md:text-5xl font-semibold text-amber-800 leading-tight px-4">
            Alina, would you like to go out on a Biryani Date with me? 🍛💞
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 px-4">
          <Button
            onClick={handleYesClick}
            size="lg"
            className="text-xl md:text-2xl px-8 md:px-12 py-6 md:py-8 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105"
          >
            Yes 😋
          </Button>

          <div className="relative">
            <Button
              ref={noButtonRef}
              onMouseEnter={moveNoButton}
              onClick={moveNoButton}
              size="lg"
              variant="outline"
              className="text-xl md:text-2xl px-8 md:px-12 py-6 md:py-8 bg-white hover:bg-amber-50 text-amber-900 border-2 border-amber-400 font-bold rounded-2xl shadow-lg transition-all duration-300 hover:scale-105"
              style={{
                position: isNoButtonMoving ? 'fixed' : 'relative',
                left: isNoButtonMoving ? `${noButtonPosition.x}px` : 'auto',
                top: isNoButtonMoving ? `${noButtonPosition.y}px` : 'auto',
                transition: isNoButtonMoving ? 'all 0.3s ease-out' : 'none'
              }}
            >
              {noButtonText}
            </Button>
          </div>
        </div>
      </div>

      {showTransition && (
        <div className="absolute inset-0 flex items-center justify-center z-20">
          <p className="text-3xl md:text-5xl font-bold text-amber-900 animate-pulse">
            I knew you'd say Yes 💞
          </p>
        </div>
      )}
    </div>
  );
}
