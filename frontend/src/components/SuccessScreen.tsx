import { useEffect, useState } from 'react';

export default function SuccessScreen() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Trigger animation after mount
    setTimeout(() => setIsVisible(true), 100);
  }, []);

  return (
    <div 
      className={`text-center space-y-8 px-4 transition-all duration-1000 ${
        isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
      }`}
    >
      <div className="space-y-4">
        <h1 className="text-4xl md:text-6xl font-bold text-amber-900 animate-bounce">
          Yay!! 💖
        </h1>
        <p className="text-2xl md:text-4xl text-amber-800 font-semibold">
          You've made me the happiest person alive!
        </p>
      </div>

      <div className="flex justify-center mt-8">
        <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-amber-400 max-w-md">
          <img 
            src="/assets/generated/dancing-couple.dim_400x300.gif" 
            alt="Dancing Couple Celebration"
            className="w-full h-auto"
          />
        </div>
      </div>

      <div className="mt-8 space-y-2">
        <p className="text-lg md:text-xl text-amber-700">
          💍 Forever together! 💕
        </p>
      </div>
    </div>
  );
}
