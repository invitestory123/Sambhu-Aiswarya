import { useCallback, useEffect, useRef, useState } from "react";
import { wedding } from "./data";

type YTPlayer = {
  playVideo: () => void;
  pauseVideo: () => void;
  unMute: () => void;
  destroy: () => void;
};

type YTNamespace = {
  Player: new (
    element: HTMLElement,
    options: {
      height: string | number;
      width: string | number;
      videoId: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YTPlayer }) => void;
        onStateChange?: (event: { data: number; target: YTPlayer }) => void;
        onError?: () => void;
      };
    },
  ) => YTPlayer;
  PlayerState: {
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
  };
};

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

export function useWeddingMusic() {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ytContainerRef = useRef<HTMLDivElement | null>(null);
  const ytPlayerRef = useRef<YTPlayer | null>(null);
  const ytReadyRef = useRef(false);
  const wantPlayRef = useRef(false);

  const audioSrc = wedding.music.src;
  const youtubeId = wedding.music.youtubeId;
  const hasMusic = Boolean(audioSrc || youtubeId);

  useEffect(() => {
    if (audioSrc || !youtubeId || typeof window === "undefined") return;

    let cancelled = false;
    const host = ytContainerRef.current;

    const initPlayer = () => {
      if (cancelled || !host || ytPlayerRef.current || !window.YT?.Player) {
        return;
      }

      // Mount an imperative child node so YouTube replacing it with an <iframe>
      // never conflicts with React's DOM reconciliation.
      host.innerHTML = "";
      const mountNode = document.createElement("div");
      host.appendChild(mountNode);

      ytPlayerRef.current = new window.YT.Player(mountNode, {
        height: 200,
        width: 200,
        videoId: youtubeId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          loop: 1,
          playlist: youtubeId,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
          origin: window.location.origin,
        },
        events: {
          onReady: (event) => {
            if (cancelled) return;
            ytReadyRef.current = true;
            if (wantPlayRef.current) {
              event.target.unMute();
              event.target.playVideo();
            }
          },
          onStateChange: (event) => {
            if (cancelled || !window.YT) return;
            if (event.data === window.YT.PlayerState.PLAYING) {
              setPlaying(true);
            } else if (event.data === window.YT.PlayerState.PAUSED) {
              setPlaying(false);
            } else if (event.data === window.YT.PlayerState.ENDED) {
              event.target.playVideo();
            }
          },
          onError: () => {
            if (!cancelled) setPlaying(false);
          },
        },
      });
    };

    if (window.YT?.Player) {
      initPlayer();
    } else {
      const prevReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prevReady?.();
        initPlayer();
      };

      if (!document.getElementById("youtube-iframe-api")) {
        const script = document.createElement("script");
        script.id = "youtube-iframe-api";
        script.src = "https://www.youtube.com/iframe_api";
        script.async = true;
        document.head.appendChild(script);
      }
    }

    return () => {
      cancelled = true;
      ytReadyRef.current = false;
      ytPlayerRef.current?.destroy();
      ytPlayerRef.current = null;
      if (host) host.innerHTML = "";
    };
  }, [audioSrc, youtubeId]);

  const startMusic = useCallback(() => {
    if (!hasMusic) return;

    if (audioSrc && audioRef.current) {
      audioRef.current
        .play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
      return;
    }

    wantPlayRef.current = true;
    if (ytPlayerRef.current && ytReadyRef.current) {
      ytPlayerRef.current.unMute();
      ytPlayerRef.current.playVideo();
    }
  }, [audioSrc, hasMusic]);

  const toggleMusic = useCallback(() => {
    if (!hasMusic) return;

    if (audioSrc && audioRef.current) {
      const audio = audioRef.current;
      if (audio.paused) {
        audio
          .play()
          .then(() => setPlaying(true))
          .catch(() => setPlaying(false));
      } else {
        audio.pause();
        setPlaying(false);
      }
      return;
    }

    if (ytPlayerRef.current && ytReadyRef.current) {
      if (playing) {
        wantPlayRef.current = false;
        ytPlayerRef.current.pauseVideo();
        setPlaying(false);
      } else {
        wantPlayRef.current = true;
        ytPlayerRef.current.unMute();
        ytPlayerRef.current.playVideo();
      }
    } else {
      wantPlayRef.current = !wantPlayRef.current;
    }
  }, [audioSrc, hasMusic, playing]);

  return {
    hasMusic,
    audioSrc,
    youtubeId,
    playing,
    audioRef,
    ytContainerRef,
    startMusic,
    toggleMusic,
  };
}
