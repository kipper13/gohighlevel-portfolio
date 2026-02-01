import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";

interface EmbedViewerProps {
  src: string;
  title: string;
  isOpen: boolean;
  onClose: () => void;
}

export const EmbedViewer = ({ src, title, isOpen, onClose }: EmbedViewerProps) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-md animate-in fade-in duration-200 p-4 sm:p-8"
      onClick={onClose}
    >
      <Button
        variant="destructive"
        size="icon"
        onClick={onClose}
        title="Close"
        className="absolute top-4 right-4 z-[110] border-white/20"
      >
        <X className="h-4 w-4" />
      </Button>

      <div
        className="w-full max-w-4xl bg-white rounded-lg overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <iframe
          src={src}
          title={title}
          loading="lazy"
          height="530"
          width="100%"
          style={{ border: "none", display: "block" }}
        />
      </div>
    </div>
  );
};
