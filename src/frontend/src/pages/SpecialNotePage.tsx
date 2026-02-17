import { useState } from 'react';
import { Button } from '@/components/ui/button';
import NoteTextBlock from '@/components/NoteTextBlock';
import { Heart } from 'lucide-react';

export default function SpecialNotePage() {
  const [showNote, setShowNote] = useState(false);

  const greetingText = "Helloo, I know you told me not to comfort you about it, but I can't see my princess being sad, so it's just a small something.";

  const noteText = `Even on quiet days.
Even on heavy days.
Even on "I don't know what to say day"
Just so you know you don't have to perform around me, you can be yourself and I'm always gonna be here for you, If u wanna talk about it or just stay on call quietly, I'm good with both. I can't really figure out the real reason but if it's about the exam it's really alright, you put in a lot of effort and You should be proud of yourself. 
I love youuu <333`;

  return (
    <div className="min-h-screen bg-romantic-gradient flex items-center justify-center p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-2xl">
        {!showNote ? (
          <div className="animate-fade-in">
            <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-romantic p-8 sm:p-10 md:p-12 space-y-8">
              <div className="flex justify-center mb-6">
                <Heart className="w-16 h-16 text-romantic-accent fill-romantic-accent animate-pulse" />
              </div>
              
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif text-romantic-dark text-center leading-relaxed">
                {greetingText}
              </h1>
              
              <div className="flex justify-center pt-6">
                <Button
                  onClick={() => setShowNote(true)}
                  size="lg"
                  className="bg-romantic-button hover:bg-romantic-button-hover text-white font-medium px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 focus-visible:ring-4 focus-visible:ring-romantic-accent/50"
                >
                  Continue
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div className="animate-fade-in">
            <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-romantic p-8 sm:p-10 md:p-12">
              <div className="flex justify-center mb-8">
                <Heart className="w-12 h-12 text-romantic-accent fill-romantic-accent" />
              </div>
              
              <NoteTextBlock text={noteText} />
            </div>
          </div>
        )}
      </div>
      
      <footer className="fixed bottom-4 left-0 right-0 text-center">
        <p className="text-white/80 text-sm">
          © {new Date().getFullYear()} · Built with{' '}
          <Heart className="inline w-4 h-4 text-romantic-accent fill-romantic-accent" />{' '}
          using{' '}
          <a
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
              typeof window !== 'undefined' ? window.location.hostname : 'special-note'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-white transition-colors"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
