import { useAudio } from "../context/AudioContext";

const formatTime = (time) => {
  if (!time) return "0:00";
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60);
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
};

const MiniPlayer = () => {
  const {
    currentTrack,
    isPlaying,
    togglePlay,
    currentTime,
    duration,
    seek,
  } = useAudio();

  if (!currentTrack) return null;

  return (
    <div className="fixed bottom-0 left-0 w-full bg-gray-900 text-white p-4">
      <div className="flex justify-between items-center mb-2">
        <div>
          <p className="font-semibold">{currentTrack.title}</p>
          <p className="text-sm text-gray-400">
            {currentTrack.artist || "Unknown Artist"}
          </p>
        </div>

        <button
          onClick={togglePlay}
          className="bg-white text-black px-4 py-1 rounded"
        >
          {isPlaying ? "Pause" : "Play"}
        </button>
      </div>

      {/* Progress bar */}
      <input
        type="range"
        min="0"
        max={duration || 0}
        value={currentTime}
        onChange={(e) => seek(Number(e.target.value))}
        className="w-full"
      />

      <div className="flex justify-between text-xs text-gray-400 mt-1">
        <span>{formatTime(currentTime)}</span>
        <span>{formatTime(duration)}</span>
      </div>
    </div>
  );
};

export default MiniPlayer;
