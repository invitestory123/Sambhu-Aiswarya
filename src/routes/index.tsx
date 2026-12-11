import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Hero } from "@/components/wedding/Hero";
import { Couple } from "@/components/wedding/Couple";
import { Countdown } from "@/components/wedding/Countdown";
import { EventDetails } from "@/components/wedding/EventDetails";
import { Footer } from "@/components/wedding/Footer";
import { Opener } from "@/components/wedding/Opener";
import { ScrollProgress } from "@/components/wedding/ScrollProgress";
import { MusicPlayer } from "@/components/wedding/MusicPlayer";
import { wedding } from "@/components/wedding/data";

const title = "Sambhu & Aiswarya · 18 April 2027, Pathanamthitta";
const description =
  "Together with their families, Sambhu Prasad A R and Aiswarya O M invite you to their wedding on 18 April 2027 at M Convention Centre, Pathanamthitta, and reception on 19 April 2027 at MT Hall, Pazhakutty.";
const ogImage = "https://sambhu-aiswarya.inviteby.top/images/og-image.jpg";
const ogUrl = "https://sambhu-aiswarya.inviteby.top/";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:url", content: ogUrl },
      { property: "og:site_name", content: "Sambhu & Aiswarya Wedding" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:image", content: ogImage },
      { property: "og:image:secure_url", content: ogImage },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Sambhu & Aiswarya Wedding Invitation" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: ogImage },
    ],
  }),
  component: Invitation,
});

function Invitation() {
  const [opened, setOpened] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const hasMusic = Boolean(wedding.music.src);

  useEffect(() => {
    document.body.style.overflow = opened ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [opened]);

  const startMusic = () => {
    if (!hasMusic || !audioRef.current) return;
    audioRef.current
      .play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false));
  };

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    } else {
      audio.pause();
      setPlaying(false);
    }
  };

  return (
    <>
      {hasMusic && <audio ref={audioRef} src={wedding.music.src} loop preload="auto" playsInline />}

      <AnimatePresence>
        {!opened && <Opener key="opener" onSealTap={startMusic} onOpen={() => setOpened(true)} />}
      </AnimatePresence>

      {opened && <ScrollProgress />}
      {opened && hasMusic && (
        <MusicPlayer playing={playing} title={wedding.music.title} onToggle={toggleMusic} />
      )}

      <motion.main
        initial={{ opacity: 0, scale: 1.03 }}
        animate={opened ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.03 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="bg-background mx-auto w-full max-w-[520px] overflow-hidden"
      >
        <Hero />
        <Couple />
        <Countdown />
        <EventDetails />
        <Footer />
      </motion.main>
    </>
  );
}
