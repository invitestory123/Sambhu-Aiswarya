import { motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";

/**
 * Floating emerald-and-gold music toggle shown once the invitation is opened
 * (renders only when a wedding audio source is configured).
 */
export function MusicPlayer({
  playing,
  title,
  onToggle,
}: {
  playing: boolean;
  title?: string;
  onToggle: () => void;
}) {
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.5 }}
      whileTap={{ scale: 0.94 }}
      aria-label={playing ? "Pause wedding music" : "Play wedding music"}
      title={title || (playing ? "Pause music" : "Play music")}
      className="border-gold/45 bg-emerald-ink/85 text-gold-soft shadow-luxe fixed right-4 bottom-4 z-40 flex items-center gap-2 rounded-full border px-3.5 py-2.5 text-[0.6rem] tracking-[0.25em] uppercase backdrop-blur-md"
    >
      {playing ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
      <span>{playing ? "Sound On" : "Play Music"}</span>
    </motion.button>
  );
}
