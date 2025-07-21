import { Trash2 } from "lucide-react";
import { cn } from "../../../lib/utils";
import { useMemo } from "react";

interface NoteProps {
  note: {
    id: string;
    title: string;
    content: string;
  };
}

const bgColors = [
  "bg-blue-100",
  "bg-blue-50",
  "bg-green-100",
  "bg-lime-100",
  "bg-yellow-100",
  "bg-amber-100",
  "bg-cyan-100",
  "bg-sky-100",
  "bg-rose-100",
  "bg-red-100",
  "bg-purple-100",
  "bg-pink-100",
  "bg-teal-100",
  "bg-orange-100",
  "bg-gray-100",
  "bg-indigo-100",
];

const shuffleArray = (array: string[]) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

const Note = ({ note }: NoteProps) => {
  const randomColor = useMemo(() => {
    const shuffledColors = shuffleArray(bgColors);
    return shuffledColors[0];
  }, []);

  return (
    <button
      className={cn(
        "w-full h-full relative p-4 rounded-lg shadow-sm cursor-pointer hover:shadow-md transition-shadow duration-200",
        randomColor
      )}
    >
      <h3 className="text-base text-left font-medium mt-6">{note.title}</h3>
      <button
        onClick={(e) => {
          e.stopPropagation();
        }}
        className="w-[32px] text-white min-w-[32px] cursor-pointer aspect-square rounded-full flex justify-center items-center bg-black/45 mix-blend-multiply absolute top-4 right-4"
      >
        <Trash2 size={16} />
      </button>
      <p className="w-full mt-4 text-sm text-left leading-normal text-zinc-700 line-clamp-3">{note.content}</p>
    </button>
  );
};

export default Note;
