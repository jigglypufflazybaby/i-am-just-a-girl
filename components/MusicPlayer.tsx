"use client";

import Image from "next/image";
import { useRef, useState } from "react";

type MusicTrack = {
  id: number;
  name: string;
  preview: {
    url: string;
    title: string;
    artist: string;
    sourceUrl: string | null;
  } | null;
};

function formatTime(seconds: number) {
  const totalSeconds = Number.isFinite(seconds) ? Math.max(0, Math.floor(seconds)) : 0;
  return `${Math.floor(totalSeconds / 60)}:${String(totalSeconds % 60).padStart(2, "0")}`;
}

function getPlaybackError(audio: HTMLAudioElement) {
  return audio.error?.code === MediaError.MEDIA_ERR_SRC_NOT_SUPPORTED
    ? "This browser can't play the official preview format."
    : "Playback could not start. Try again.";
}

export function MusicPlayer({ tracks }: { tracks: MusicTrack[] }) {
  const firstPlayableTrack = tracks.findIndex((track) => track.preview);
  const [selectedIndex, setSelectedIndex] = useState(
    firstPlayableTrack === -1 ? 0 : firstPlayableTrack,
  );
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isShuffle, setIsShuffle] = useState(false);
  const [isRepeat, setIsRepeat] = useState(false);
  const [favoriteIds, setFavoriteIds] = useState<number[]>([]);
  const [libraryIds, setLibraryIds] = useState<number[]>([]);
  const [message, setMessage] = useState("");
  const [playbackError, setPlaybackError] = useState("");
  const audioRef = useRef<HTMLAudioElement>(null);
  const autoplayAfterLoad = useRef(false);

  const selectedTrack = tracks[selectedIndex];
  const playableIndices = tracks.reduce<number[]>(
    (indices, track, index) => (track.preview ? [...indices, index] : indices),
    [],
  );
  const hasPreview = Boolean(selectedTrack?.preview);
  const progress = duration > 0 ? Math.min((elapsed / duration) * 100, 100) : 0;
  const isFavorite = selectedTrack ? favoriteIds.includes(selectedTrack.id) : false;
  const isInLibrary = selectedTrack ? libraryIds.includes(selectedTrack.id) : false;

  async function playPreview() {
    const audio = audioRef.current;
    if (!audio || !selectedTrack?.preview) return;

    setPlaybackError("");
    try {
      await audio.play();
    } catch {
      setIsPlaying(false);
      setPlaybackError(getPlaybackError(audio));
    }
  }

  function selectTrack(index: number) {
    if (index === selectedIndex) return;

    autoplayAfterLoad.current = isPlaying;
    setSelectedIndex(index);
    setElapsed(0);
    setDuration(0);
    setIsPlaying(false);
    setMessage("");
    setPlaybackError("");
  }

  function skipTrack(direction: -1 | 1) {
    if (playableIndices.length < 2) return;

    let nextIndex: number;
    if (direction === 1 && isShuffle) {
      const alternatives = playableIndices.filter((index) => index !== selectedIndex);
      nextIndex = alternatives[Math.floor(Math.random() * alternatives.length)];
    } else {
      const currentPosition = playableIndices.indexOf(selectedIndex);
      const nextPosition =
        (currentPosition + direction + playableIndices.length) % playableIndices.length;
      nextIndex = playableIndices[nextPosition];
    }

    selectTrack(nextIndex);
  }

  function togglePlayback() {
    const audio = audioRef.current;
    if (!audio || !hasPreview) return;
    if (audio.paused) {
      void playPreview();
    } else {
      audio.pause();
    }
  }

  function toggleFavorite() {
    if (!selectedTrack) return;
    setFavoriteIds((current) =>
      isFavorite
        ? current.filter((id) => id !== selectedTrack.id)
        : [...current, selectedTrack.id],
    );
    setMessage(isFavorite ? "Removed from favorites" : "Added to favorites");
  }

  function toggleLibrary() {
    if (!selectedTrack) return;
    setLibraryIds((current) =>
      isInLibrary
        ? current.filter((id) => id !== selectedTrack.id)
        : [...current, selectedTrack.id],
    );
    setMessage(isInLibrary ? "Removed from your library" : "Added to your library");
  }

  if (tracks.length === 0 || !selectedTrack) {
    return (
      <div className="music-player">
        <p className="typewriter text-[10px] uppercase tracking-[0.22em] opacity-70">
          short official previews
        </p>
        <p className="mt-2 text-sm opacity-75">
          Add songs under Music and they&apos;ll show up here.
        </p>
      </div>
    );
  }

  return (
    <div className="music-player">
      <p className="typewriter text-[10px] uppercase tracking-[0.22em] opacity-70">
        short official preview
      </p>
      <div className={`mp3-player-device${isPlaying ? " is-playing" : ""}`}>
        <Image
          className="mp3-device-art"
          src="/contact/files%20(8)/mp3-player.png"
          alt=""
          fill
          sizes="(max-width: 860px) 100vw, 448px"
          unoptimized
        />
        <div className="mp3-screen">
          <div className="mp3-album-icon" aria-hidden="true">
            ♫
          </div>
          <div className="mp3-track-info" aria-live="polite">
            <p className="mp3-track-title">{selectedTrack.name}</p>
            <p className="mp3-track-artist">
              {selectedTrack.preview?.artist ?? "preview unavailable"}
            </p>
          </div>
          <div className="mp3-equalizer" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="mp3-progress">
            <span>{formatTime(elapsed)}</span>
            <input
              className="mp3-seek"
              type="range"
              aria-label={`Seek ${selectedTrack.name}`}
              min={0}
              max={Math.max(duration, 1)}
              step={0.1}
              value={Math.min(elapsed, duration)}
              disabled={!hasPreview || duration === 0}
              style={{
                background: `linear-gradient(90deg, #344a54 ${progress}%, rgba(41, 61, 71, 0.22) ${progress}%)`,
              }}
              onChange={(event) => {
                const nextTime = Number(event.currentTarget.value);
                if (audioRef.current) audioRef.current.currentTime = nextTime;
                setElapsed(nextTime);
              }}
            />
            <span>{formatTime(duration)}</span>
          </div>
        </div>
        <div className="mp3-device-controls" role="group" aria-label="Music controls">
          <button
            type="button"
            className={`mp3-control${isRepeat ? " is-active" : ""}`}
            aria-label="Toggle repeat"
            aria-pressed={isRepeat}
            disabled={!hasPreview}
            onClick={() => setIsRepeat((repeat) => !repeat)}
          >
            <span className="mp3-control-face" aria-hidden="true">↻</span>
          </button>
          <button
            type="button"
            className={`mp3-control${isShuffle ? " is-active" : ""}`}
            aria-label="Toggle shuffle"
            aria-pressed={isShuffle}
            disabled={playableIndices.length < 2}
            onClick={() => setIsShuffle((shuffle) => !shuffle)}
          >
            <span className="mp3-control-face" aria-hidden="true">⤨</span>
          </button>
          <button
            type="button"
            className="mp3-control"
            aria-label="Previous song"
            disabled={playableIndices.length < 2}
            onClick={() => skipTrack(-1)}
          >
            <span className="mp3-control-face mp3-control-skip" aria-hidden="true">|◀</span>
          </button>
          <button
            type="button"
            className={`mp3-control mp3-control-play${isPlaying ? " is-playing" : ""}`}
            aria-label={isPlaying ? "Pause song" : "Play song"}
            disabled={!hasPreview}
            onClick={togglePlayback}
          >
            <span className="mp3-control-face" aria-hidden="true">{isPlaying ? "Ⅱ" : "▶"}</span>
          </button>
          <button
            type="button"
            className="mp3-control"
            aria-label="Next song"
            disabled={playableIndices.length < 2}
            onClick={() => skipTrack(1)}
          >
            <span className="mp3-control-face mp3-control-skip" aria-hidden="true">▶|</span>
          </button>
          <button
            type="button"
            className={`mp3-control${isInLibrary ? " is-active" : ""}`}
            aria-label={isInLibrary ? "Remove from library" : "Add to library"}
            aria-pressed={isInLibrary}
            onClick={toggleLibrary}
          >
            <span className="mp3-control-face" aria-hidden="true">{isInLibrary ? "✓" : "+"}</span>
          </button>
          <button
            type="button"
            className={`mp3-control${isFavorite ? " is-active" : ""}`}
            aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
            aria-pressed={isFavorite}
            onClick={toggleFavorite}
          >
            <span className="mp3-control-face mp3-control-heart" aria-hidden="true">
              {isFavorite ? "♥" : "♡"}
            </span>
          </button>
        </div>
        {selectedTrack.preview && (
          <audio
            key={selectedTrack.preview.url}
            ref={audioRef}
            className="music-audio"
            aria-hidden="true"
            preload="auto"
            src={selectedTrack.preview.url}
            loop={isRepeat}
            onLoadedMetadata={(event) => {
              const nextDuration = event.currentTarget.duration;
              setDuration(Number.isFinite(nextDuration) ? nextDuration : 0);
            }}
            onTimeUpdate={(event) => setElapsed(event.currentTarget.currentTime)}
            onPlay={() => {
              setIsPlaying(true);
              setPlaybackError("");
            }}
            onPause={() => setIsPlaying(false)}
            onEnded={() => setIsPlaying(false)}
            onCanPlay={() => {
              if (!autoplayAfterLoad.current) return;
              autoplayAfterLoad.current = false;
              void playPreview();
            }}
            onError={(event) => {
              setIsPlaying(false);
              setPlaybackError(getPlaybackError(event.currentTarget));
            }}
          />
        )}
      </div>
      {playbackError && (
      <div className="mp3-feedback is-error" role="alert">
        <p>{playbackError}</p>
        {selectedTrack.preview?.sourceUrl && (
          <a href={selectedTrack.preview.sourceUrl} target="_blank" rel="noreferrer">
            Open in Apple Music
          </a>
        )}
      </div>
      )}
      {message && (
        <p className="mp3-feedback" role="status">
          {message}
        </p>
      )}
      {!hasPreview && (
        <p className="mp3-feedback" role="status">
          No playable preview is available for this song.
        </p>
      )}
    </div>
  );
}
