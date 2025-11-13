import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const FormPlaylist = ({ listaPlaylists, setListaPlaylists }) => {
  const [playlistName, setPlaylistName] = useState("");
  const [songs, setSongs] = useState([]);
  const [selectedSongs, setSelectedSongs] = useState([]);
  const navigate = useNavigate();
  const [errors, setErrors] = useState(
        {

        }
    )

  useEffect(() => {
    axios
      .get("http://localhost:8000/api/songs")
      .then((res) => setSongs(res.data))
      .catch((err) => console.error(err));
  }, []);

  const handleSongSelect = (title) => {
    if (selectedSongs.includes(title)) {
      setSelectedSongs(selectedSongs.filter((song) => song !== title));
    } else {
      setSelectedSongs([...selectedSongs, title]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const URL = "http://localhost:8000/api/playlists";
    const data = {
      name: playlistName,
      songs: selectedSongs,
    };

    axios.post(URL, data).then(
      response => {
        setListaPlaylists([...listaPlaylists, response.data]);
        navigate("/playlists");
      })
      .catch(
        e => {
            setErrors(e.response.data.errors);
      });
  };

  return (
    <div>
      <h2>Crear nueva Playlist</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="playlistName">Nombre de la Playlist:</label>
          < input type="text" id="playlistName" value={playlistName} onChange={(e) => setPlaylistName(e.target.value)} />
          {errors.name && <p style={{ color: "red" }}>{errors.name.message}</p>}
        </div>

        <h3>Selecciona las canciones:</h3>
        {songs.length > 0 ? (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {songs.map((song) => (
              <li key={song._id}>
                <label>
                  <input type="checkbox" checked={selectedSongs.includes(song.title)} onChange={() => handleSongSelect(song.title)}
                  />
                  {song.title} — {song.artist}
                </label>
              </li>
            ))}
          </ul>
        ) : (
          <p>No hay canciones disponibles.</p>
        )}

        <button type="submit">Crear Playlist</button>
      </form>
    </div>
  );
};

export default FormPlaylist;
