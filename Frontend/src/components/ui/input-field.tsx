import { cn } from "../../lib/utils";

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  description?: string;
  id: string;
  icon?: React.ReactNode;
  inputSize?: "sm" | "base";
  srOnly?: boolean;
  required?: boolean;
  className?: string;
}

const baseStyles =
  "w-full bg-white inset-ring rounded-lg inset-ring-gray-400 shadow-xs bg-clip-padding brand-radius font-[450] font-satoshi placeholder:text-muted-2/80 hover:inset-ring-gray-500 outline-none focus:ring-2 focus:ring-gray-400 focus:inset-ring-gray-500";

const containerStyles = {
  sm: "[&_svg]:size-[1.05rem]",
  base: "[&_svg]:size-[1.10rem]",
};

const InputField = ({ label, description, icon, id, inputSize = "sm", srOnly = false, className, ...props }: InputFieldProps) => {
  const sizeStyles = {
    sm: `h-[40px] sm:text-sm ${icon ? "pl-10" : "pl-3"} pr-3`,
    base: `h-[52px] ${icon ? "pl-10" : "pl-3"} pr-3`,
  };

  const size = inputSize;

  return (
    <div className="w-full">
      <label htmlFor={id} className={cn("block text-sm font-medium text-foreground", srOnly && "sr-only", description ? "mb-1" : "mb-2")}>
        {label}
      </label>
      {description && <p className="text-xs text-muted mb-3">{description}</p>}
      <div className={cn("relative w-full", containerStyles[size])}>
        <input id={id} className={cn(baseStyles, sizeStyles[size], className)} {...props} />
        {icon && <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-2 pointer-events-none">{icon}</span>}
      </div>
    </div>
  );
};

export default InputField;
