import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const UpdatePlaylistForm = ({ listaPlaylists, setListaPlaylists }) => {
  const [playlistName, setPlaylistName] = useState("");
  const [allSongs, setAllSongs] = useState([]);
  const [selectedSongs, setSelectedSongs] = useState([]); 
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const { id } = useParams();

  const index = listaPlaylists.findIndex((pl) => pl._id == id);

  useEffect(() => {
    axios
      .get("http://localhost:8000/api/songs")
      .then((res) => setAllSongs(res.data))
      .catch((err) => console.log(err));
  }, []);

  useEffect(() => {
    const found = listaPlaylists.find((pl) => pl._id == id);
    if (found) {
      setPlaylistName(found.name);
      setSelectedSongs(found.songs.map((s) => s.title));
    }
  }, [listaPlaylists, id]);

  const toggleSong = (songTitle) => { 
    if (selectedSongs.includes(songTitle)) {
      setSelectedSongs(selectedSongs.filter((title) => title !== songTitle));
    } else {
      setSelectedSongs([...selectedSongs, songTitle]);
    }
  };

  const updatePlaylist = (e) => {
    e.preventDefault();

    const data = {
      name: playlistName,
      songs: selectedSongs, 
    };

    const URL = `http://localhost:8000/api/playlists/${id}`;

    axios
      .put(URL, data)
      .then((res) => {
        const updatedList = [...listaPlaylists];
        updatedList[index] = res.data;
        setListaPlaylists(updatedList);

        navigate(`/playlists/${id}`);
      })
      .catch((err) => {
        setErrors(err.response?.data?.errors || {});
      });
  };

  return (
    <form onSubmit={updatePlaylist}>
      <h2>Editar Playlist</h2>

      <div>
        <label>Nombre:</label>
        <input
          type="text"
          value={playlistName}
          onChange={(e) => setPlaylistName(e.target.value)}
        />
        {errors.name && <p style={{ color: "red" }}>{errors.name.message}</p>}
      </div>

      <h3>Canciones disponibles</h3>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {allSongs.map((song) => (
          <li key={song._id}>
            <label>
              <input
                type="checkbox"
                checked={selectedSongs.includes(song.title)}
                onChange={() => toggleSong(song.title)}
              />
              {song.title} — {song.artist}
            </label>
          </li>
        ))}
      </ul>

      <button>Guardar cambios</button>
    </form>
  );
};

export default UpdatePlaylistForm;