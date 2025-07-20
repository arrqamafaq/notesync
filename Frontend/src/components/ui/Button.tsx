import { cn } from "../../lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
  onClick?: () => void;
}

export const baseStyles =
  "h-[40px] block flex items-center justify-center cursor-pointer px-6 rounded-lg text-sm font-medium transition-colors";
const variantStyles = {
  primary: "bg-zinc-950 text-white hover:bg-zinc-800",
  secondary: "bg-white text-zinc-900 border border-zinc-300 hover:bg-zinc-100",
};

const Button = ({ children, variant = "primary", className, onClick }: ButtonProps) => {
  const combinedStyles = cn(baseStyles, variantStyles[variant], className);

  return (
    <button onClick={onClick} className={combinedStyles}>
      {children}
    </button>
  );
};

export default Button;
