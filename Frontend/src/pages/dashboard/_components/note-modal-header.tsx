import { X } from "lucide-react";

interface NoteModalHeaderProps {
  title: string;
  onClose: () => void;
}

const NoteModalHeader = ({ title, onClose }: NoteModalHeaderProps) => {
  return (
    <div className="flex items-center justify-between p-4 border-b border-zinc-300">
      <h3 className="text-sm text-zinc-900 font-medium">{title}</h3>
      <button
        onClick={onClose}
        className="w-[32px] min-w-[32px] cursor-pointer hover:bg-zinc-200 transition-all aspect-square rounded-full text-zinc-800 flex justify-center items-center bg-zinc-100"
      >
        <X size={16} />
      </button>
    </div>
  );
};

export default NoteModalHeader;
