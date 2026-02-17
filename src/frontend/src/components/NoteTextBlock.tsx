interface NoteTextBlockProps {
  text: string;
}

export default function NoteTextBlock({ text }: NoteTextBlockProps) {
  return (
    <div className="space-y-6">
      <div className="prose prose-lg max-w-none">
        <p className="text-romantic-dark text-lg sm:text-xl md:text-2xl leading-relaxed whitespace-pre-wrap font-serif text-center">
          {text}
        </p>
      </div>
    </div>
  );
}
