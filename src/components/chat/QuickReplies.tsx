import { getTextLanguage } from "@/lib/text-language";

interface QuickRepliesProps {
  label: string;
  replies: string[];
  onSelect: (text: string) => void;
}

export function QuickReplies({ label, replies, onSelect }: QuickRepliesProps) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {replies.map((reply) => (
        <li key={reply}>
          <button
            type="button"
            lang={getTextLanguage(reply)}
            onClick={() => onSelect(reply)}
            className="min-h-11 rounded-control border border-primary px-3 py-2 text-left font-medium text-primary transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {reply}
          </button>
        </li>
      ))}
    </ul>
  );
}
