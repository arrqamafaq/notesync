import { useEffect } from "react";
import FocusLock from "react-focus-lock";
import { cn } from "../../lib/utils";

interface ModalProps {
  children: React.ReactNode;
  isOpen: boolean;
  onClose: () => void;
  className?: string;
}

const Modal = ({ children, isOpen, onClose, className }: ModalProps) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <>
      <div className="fixed z-50 inset-0 w-full h-dvh bg-black/20 backdrop-blur-[2px] overflow-hidden" />
      <FocusLock className="fixed z-50 inset-0 w-full h-dvh">
        <div onClick={onClose} className={cn("w-full h-full px-4 xl:px-0", className)}>
          {children}
        </div>
      </FocusLock>
    </>
  );
};

export default Modal;
