import React from "react";
import { useAudio } from "../context/AudioContext";

const TrackCard = ({ track }) => {
  const { playTrack } = useAudio();

  return (
    <div className="bg-gray-100 p-4 rounded shadow-md flex justify-between items-center mb-2">
      <div>
        <h3 className="font-semibold">{track.title}</h3>
      </div>
      <button
        onClick={() => playTrack(track)}
        className="bg-blue-500 text-white px-3 py-1 rounded"
      >
        Play
      </button>
    </div>
  );
};

export default TrackCard;
