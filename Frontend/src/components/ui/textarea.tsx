import { cn } from "../../lib/utils";

export interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  id: string;
  srOnly?: boolean;
  required?: boolean;
  className?: string;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
}

const baseStyle =
  "w-full p-3 sm:text-sm min-h-32 max-h-64 border border-zinc-300 overflow-y-auto resize-none field-sizing-content input-focus appearance-none transition duration-150 shadow-xs rounded-md";

const TextArea = ({ label, id, required, srOnly, className, onChange, ...props }: TextAreaProps) => {
  const combinedClassName = cn(baseStyle, className);

  return (
    <div className="w-full">
      <label htmlFor={id} className={cn("block text-sm font-medium text-foreground mb-2", srOnly && "sr-only")}>
        {label}
      </label>
      <textarea {...props} onChange={onChange} id={id} required={required} className={combinedClassName} />
    </div>
  );
};

export default TextArea;
