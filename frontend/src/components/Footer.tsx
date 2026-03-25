import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="fixed bottom-0 left-0 right-0 py-4 text-center text-sm text-pink-800">
      <p className="flex items-center justify-center gap-1">
        © 2025. Built with <Heart className="w-4 h-4 fill-pink-600 text-pink-600 inline" /> using{' '}
        <a 
          href="https://caffeine.ai" 
          target="_blank" 
          rel="noopener noreferrer"
          className="font-semibold hover:text-pink-600 transition-colors underline"
        >
          caffeine.ai
        </a>
      </p>
    </footer>
  );
}
