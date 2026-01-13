import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import { useAudio } from "../context/AudioContext";

const MusicList = () => {
  const [tracks, setTracks] = useState([]);
  const { playTrack, currentTrack, isPlaying } = useAudio();

  useEffect(() => {
    const fetchTracks = async () => {
      const { data, error } = await supabase
        .from("tracks")
        .select("id, title, artist, file_url");

      if (!error) setTracks(data);
    };

    fetchTracks();
  }, []);

  return (
    <div className="p-6 pb-28">
      <h1 className="text-2xl font-bold mb-6">🎵 Music List</h1>

      {tracks.length === 0 && (
        <p className="text-gray-500">No songs uploaded yet.</p>
      )}

      {tracks.map((track) => {
        const isCurrent = currentTrack?.id === track.id;

        return (
          <div
            key={track.id}
            className="flex justify-between items-center mb-4 border-b pb-3"
          >
            <div>
              <p className="font-semibold">{track.title}</p>
              <p className="text-sm text-gray-500">
                {track.artist || "Unknown Artist"}
              </p>
            </div>

            <button
              onClick={() => playTrack(track)}
              className="bg-black text-white px-4 py-1 rounded"
            >
              {isCurrent && isPlaying ? "Playing" : "Play"}
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default MusicList;
