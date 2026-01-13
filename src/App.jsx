import { Routes, Route } from "react-router-dom";
import MusicList from "./Pages/MusicList";
import MiniPlayer from "./components/MiniPlayer";
// import UploadSong from "./Pages/Uploadsong";
import NewUploadMusic from "./Pages/NewUploadMusic";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<MusicList />} />
        <Route path="/new-upload" element={<NewUploadMusic />} />
        {/* <Route path="/upload" element={<UploadSong />} /> */}
      </Routes>

      {/* Global audio player */}
      <MiniPlayer />
    </>
  );
};

export default App;
