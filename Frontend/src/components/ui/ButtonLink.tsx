import { Link } from "react-router-dom";
import { cn } from "../../lib/utils";
import { baseStyles } from "./Button";

interface ButtonLinkProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
  href: string;
  target?: "_self" | "_blank";
}

const variantStyles = {
  primary: "bg-zinc-950 text-white hover:bg-zinc-800",
  secondary: "bg-white text-zinc-900 border border-zinc-300 hover:bg-zinc-100",
};

const ButtonLink = ({ children, variant = "primary", className, href, target = "_self" }: ButtonLinkProps) => {
  const combinedStyles = cn(baseStyles, variantStyles[variant], className);

  return (
    <Link to={href} target={target} className={combinedStyles}>
      {children}
    </Link>
  );
};

export default ButtonLink;
